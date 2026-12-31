import AppKit
import CoreGraphics
import WebKit

private enum Mode: String {
    case paused, local, global, denied
}

// The tap runs on the main run loop. No event object crosses the callback
// boundary. Only a count is handed off to the UI, at most once per frame.
private final class Counter {
    var onCount: ((Int) -> Void)?
    var onFailure: (() -> Void)?
    private var tap: CFMachPort?
    private var source: CFRunLoopSource?
    private var pending = 0

    private func increment() {
        pending += 1
        guard pending == 1 else { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + .milliseconds(16)) { [weak self] in
            self?.flush()
        }
    }

    private func flush() {
        let n = pending
        pending = 0
        if n > 0 { onCount?(n) }
    }

    func startGlobal() -> Bool {
        let types: [CGEventType] = [.keyDown, .leftMouseDown, .rightMouseDown, .otherMouseDown]
        let mask = types.reduce(CGEventMask(0)) { $0 | (CGEventMask(1) << $1.rawValue) }
        guard let port = CGEvent.tapCreate(
            tap: .cgAnnotatedSessionEventTap, place: .tailAppendEventTap, options: .listenOnly,
            eventsOfInterest: mask, callback: { _, type, event, context in
                guard let context = context else { return Unmanaged.passUnretained(event) }
                let counter = Unmanaged<Counter>.fromOpaque(context).takeUnretainedValue()
                switch type {
                case .tapDisabledByTimeout:
                    if let port = counter.tap { CGEvent.tapEnable(tap: port, enable: true) }
                case .tapDisabledByUserInput:
                    DispatchQueue.main.async { [weak counter] in
                        guard let counter = counter, counter.tap != nil else { return }
                        counter.onFailure?()
                    }
                case .keyDown, .leftMouseDown, .rightMouseDown, .otherMouseDown:
                    // Local key and board handlers count events for this process.
                    if event.getIntegerValueField(.eventTargetUnixProcessID) != getpid(),
                       type != .keyDown || event.getIntegerValueField(.keyboardEventAutorepeat) == 0 {
                        counter.increment()
                    }
                default: break
                }
                return Unmanaged.passUnretained(event)
            }, userInfo: Unmanaged.passUnretained(self).toOpaque()
        ) else { return false }
        guard let runSource = CFMachPortCreateRunLoopSource(kCFAllocatorDefault, port, 0) else {
            CFMachPortInvalidate(port)
            return false
        }
        tap = port
        source = runSource
        CFRunLoopAddSource(CFRunLoopGetMain(), runSource, .commonModes)
        CGEvent.tapEnable(tap: port, enable: true)
        return true
    }

    var isListening: Bool {
        guard let tap else { return false }
        return CFMachPortIsValid(tap) && CGEvent.tapIsEnabled(tap: tap)
    }

    func stop() {
        if let source = source { CFRunLoopRemoveSource(CFRunLoopGetMain(), source, .commonModes) }
        if let tap = tap { CFMachPortInvalidate(tap) }
        source = nil
        tap = nil
        pending = 0
    }
}

private final class AppDelegate: NSObject, NSApplicationDelegate, WKScriptMessageHandler, WKNavigationDelegate {
    private let testing = CommandLine.arguments.contains("--smoke-test")
    private let counter = Counter()
    private let preference = "backgroundChopping"
    private let webRoot = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
    private var startPage: URL { webRoot.appendingPathComponent("index.html") }
    private var window: NSWindow!
    private var view: WKWebView!
    private var ready = false
    private var mode: Mode = .paused
    private var requested: Mode = .local
    private var recovering = false
    private var accessCheck: Timer?

    func applicationDidFinishLaunching(_ notification: Notification) {
        installMenu()
        NSWorkspace.shared.notificationCenter.addObserver(self, selector: #selector(wake),
            name: NSWorkspace.didWakeNotification, object: nil)
        let config = WKWebViewConfiguration()
        if testing {
            config.websiteDataStore = .nonPersistent()
            DispatchQueue.main.asyncAfter(deadline: .now() + 12) { exit(2) }
        } else if UserDefaults.standard.bool(forKey: preference) {
            requested = .global
        }
        config.userContentController.add(self, name: "app")
        view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = self
        view.allowsLinkPreview = false
        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 440, height: 540),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable],
                          backing: .buffered, defer: false)
        window.title = "ChopChop"
        window.contentView = view
        window.contentMinSize = NSSize(width: 310, height: 390)
        window.isReleasedWhenClosed = false
        NotificationCenter.default.addObserver(self, selector: #selector(closeKitchen),
            name: NSWindow.willCloseNotification, object: window)
        window.center()
        if !testing { window.setFrameAutosaveName("Kitchen") }
        window.makeKeyAndOrderFront(nil)
        if !testing { NSApp.activate(ignoringOtherApps: true) }
        counter.onCount = { [weak self] count in
            self?.view.evaluateJavaScript("window.nativeChop(\(count))", completionHandler: nil)
        }
        counter.onFailure = { [weak self] in self?.setMode(.denied) }
        view.loadFileURL(startPage, allowingReadAccessTo: webRoot)
    }

    private func stopListening() {
        accessCheck?.invalidate()
        accessCheck = nil
        counter.stop()
    }

    private func setMode(_ next: Mode, prompt: Bool = false) {
        guard ready, !testing else { return }
        stopListening()
        requested = next
        mode = next
        if next == .global {
            let allowed = CGPreflightListenEventAccess() || (prompt && CGRequestListenEventAccess())
            if allowed && counter.startGlobal() {
                accessCheck = Timer.scheduledTimer(withTimeInterval: 3, repeats: true) { [weak self] _ in
                    self?.checkAccess()
                }
                accessCheck?.tolerance = 0.5
            } else {
                mode = .denied
            }
        }
        UserDefaults.standard.set(requested == .global, forKey: preference)
        sendStatus()
    }

    private func sendStatus() {
        view.evaluateJavaScript("window.nativeStatus('\(mode.rawValue)')", completionHandler: nil)
    }

    func applicationDidBecomeActive(_ notification: Notification) {
        checkAccess()
    }

    @objc private func wake(_ notification: Notification) {
        if mode == .global { setMode(.global) }
    }

    private func checkAccess() {
        guard ready, !testing, requested == .global else { return }
        let allowed = CGPreflightListenEventAccess()
        if mode == .denied && allowed {
            setMode(.global)
        } else if mode == .global && (!allowed || !counter.isListening) {
            setMode(.global)
        }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame,
              message.frameInfo.request.url?.standardizedFileURL == startPage.standardizedFileURL,
              let command = message.body as? String else { return }
        switch command {
        case "ready":
            guard !ready else { return }
            ready = true
            recovering = false
            if testing || UserDefaults.standard.object(forKey: preference) == nil {
                requested = .global
                view.evaluateJavaScript("window.nativeWelcome()")
            } else {
                setMode(requested)
            }
        case "welcomeReady":
            guard ready, requested == .global, mode == .paused else { return }
            if testing {
                mode = .local
                sendStatus()
                view.evaluateJavaScript("window.smokeTest()") { result, error in
                    if let error = error { NSLog("Smoke test: %@", error.localizedDescription) }
                    exit((result as? Bool) == true ? 0 : 1)
                }
            } else {
                UserDefaults.standard.set(true, forKey: preference)
                setMode(.global, prompt: true)
            }
        case "pin": window.level = .floating
        case "unpin": window.level = .normal
        case "enable": setMode(.global, prompt: true)
        case "local": setMode(.local)
        case "pause": setMode(.paused)
        case "settings": openSettings()
        default: break
        }
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let page = navigationAction.request.url?.standardizedFileURL
        decisionHandler(navigationAction.targetFrame?.isMainFrame == true &&
                        page == startPage.standardizedFileURL ? .allow : .cancel)
    }

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        // A reload starts with a new JS context and must handshake again.
        ready = false
        stopListening()
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        stopListening()
        ready = false
        if recovering { loadFailed(); return }
        recovering = true
        webView.loadFileURL(startPage, allowingReadAccessTo: webRoot)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!,
                 withError error: Error) { loadFailed() }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!,
                 withError error: Error) { loadFailed() }

    private func loadFailed() {
        stopListening()
        if testing { exit(1) }
        let alert = NSAlert()
        alert.messageText = "ChopChop couldn’t open the kitchen."
        alert.informativeText = "Try reinstalling the app."
        alert.runModal()
        NSApp.terminate(nil)
    }

    private func installMenu() {
        let bar = NSMenu()
        let app = NSMenu(title: "ChopChop")
        bar.addItem(withTitle: "ChopChop", action: nil, keyEquivalent: "").submenu = app
        app.addItem(withTitle: "About ChopChop", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
        app.addItem(.separator())
        app.addItem(withTitle: "Hide ChopChop", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
        app.addItem(withTitle: "Quit ChopChop", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        let input = NSMenu(title: "Input")
        bar.addItem(withTitle: "Input", action: nil, keyEquivalent: "").submenu = input
        input.addItem(withTitle: "Pause", action: #selector(pause), keyEquivalent: "p").target = self
        input.addItem(withTitle: "Count in This App", action: #selector(local), keyEquivalent: "").target = self
        input.addItem(withTitle: "Count in All Apps…", action: #selector(enable), keyEquivalent: "").target = self
        input.addItem(.separator())
        input.addItem(withTitle: "Input Monitoring Settings…", action: #selector(openSettings), keyEquivalent: "").target = self
        let windows = NSMenu(title: "Window")
        bar.addItem(withTitle: "Window", action: nil, keyEquivalent: "").submenu = windows
        windows.addItem(withTitle: "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
        windows.addItem(withTitle: "Zoom", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
        windows.addItem(withTitle: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        NSApp.windowsMenu = windows
        NSApp.mainMenu = bar
    }

    @objc private func pause() { setMode(.paused) }
    @objc private func local() { setMode(.local) }
    @objc private func enable() { setMode(.global, prompt: true) }
    @objc private func openSettings() {
        guard !testing else { return }
        NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_ListenEvent")!)
    }

    @objc private func closeKitchen(_ notification: Notification) {
        ready = false
        stopListening()
        NSApp.terminate(nil)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    func applicationWillTerminate(_ notification: Notification) {
        stopListening()
        view.configuration.userContentController.removeScriptMessageHandler(forName: "app")
    }
}

private let delegate = AppDelegate()
let application = NSApplication.shared
application.setActivationPolicy(.regular)
application.delegate = delegate
application.run()
