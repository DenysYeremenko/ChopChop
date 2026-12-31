import AppKit
import WebKit

// Exercise the signed bundle's page without modifying its signature or the player's collection.
let app = NSApplication.shared
let config = WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
config.userContentController.addUserScript(WKUserScript(source: """
    window.burstDone = new Promise(resolve => {
      let releases = 0
      window.addEventListener('keyup', () => { if (++releases === 101) resolve() })
    })
    """, injectionTime: .atDocumentStart, forMainFrameOnly: true))
let view = WKWebView(frame: NSRect(x: 0, y: 0, width: 310, height: 390), configuration: config)
let window = NSWindow(contentRect: view.frame, styleMask: [.titled], backing: .buffered, defer: false)
window.contentView = view
window.makeFirstResponder(view)

final class Test: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
    private var commands: [String] = []

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let command = message.body as? String else { exit(1) }
        commands.append(command)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        // Deliver a fast burst through AppKit before testing batched bridge counts.
        for _ in 0..<101 {
            for (type, repeated) in [(NSEvent.EventType.keyDown, false), (.keyDown, true), (.keyDown, true), (.keyUp, false)] {
                let press = NSEvent.keyEvent(with: type, location: .zero, modifierFlags: [],
                    timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: window.windowNumber,
                    context: nil, characters: "a", charactersIgnoringModifiers: "a", isARepeat: repeated, keyCode: 0)!
                window.sendEvent(press)
            }
        }
        webView.callAsyncJavaScript("""
            await window.burstDone
            const label = id => document.getElementById(id).textContent
            if (label('name') !== 'Olivier' || label('count') !== '101 / 960 strokes') {
              throw Error('AppKit burst: ' + label('name') + ' ' + label('count'))
            }
            if (matchMedia('(prefers-reduced-motion: reduce)').matches !== reduced) throw Error('Motion preference')
            if (reduced && document.getAnimations().length) throw Error('Unexpected motion')
            const pieces = () => document.querySelectorAll('[data-art="pieces"] > g').length
            if (pieces() !== 5) throw Error('Expected five cubes after twelve whole cucumbers')
            nativeChop(3)
            if (pieces() !== 0 || label('food') !== 'cucumber') throw Error('Missing refill')
            nativeChop()
            if (pieces() !== 1) throw Error('First cut after refill')
            if (document.querySelectorAll('#served .lock').length !== 24) throw Error('Expected locked plates')
            document.getElementById('book').click()
            document.querySelector('.gallery button').click()
            if (document.querySelector('article')) throw Error('Premature recipe')
            document.getElementById('close').click()
            nativeChop(33304)
            if (label('name') !== 'Olivier' || label('count') !== '1 / 960 strokes') throw Error('Wraparound')
            const images = Array.from(document.querySelectorAll('#served img'))
            if (images.length !== 24 || document.querySelector('#served .lock')) throw Error('Missing plates')
            await Promise.all(images.map(image => image.decode()))
            if (label('winner') !== 'Fruit Salad') throw Error('Wrong winner')
            document.getElementById('openRecipe').click()
            const dish = document.querySelector('.dish')
            await dish.decode()
            if (dish.width <= images[0].width) throw Error('Small preview')
            if (label('title') !== 'Fruit Salad' || document.querySelectorAll('article dd').length !== 7 ||
                document.querySelector('article dd').textContent !== '150 g' ||
                document.querySelectorAll('article li').length !== 2) throw Error('Recipe card')
            document.querySelector('.preview button:last-child').click()
            if (label('title') !== 'Olivier') throw Error('Plate navigation')
            nativeChop(5)
            if (label('count') !== '1 / 960 strokes') throw Error('Input during preview')
            document.getElementById('close').click()
            document.getElementById('pause').click()
            nativeStatus('paused')
            nativeChop(4)
            if (label('count') !== '1 / 960 strokes') throw Error('Input during pause')
            document.getElementById('pause').click()
            nativeStatus('local')
            nativeChop(959)
            await new Promise(resolve => setTimeout(resolve, 5200))
            if (!document.getElementById('celebration').hidden || label('name') !== 'Village Salad' || label('count') !== '0 / 1408 strokes') throw Error('Auto advance')
            return true
            """, arguments: ["reduced": NSWorkspace.shared.accessibilityDisplayShouldReduceMotion],
            in: nil, in: .page) { result in
            switch result {
            case .success:
                guard self.commands == ["ready", "pause", "local"] else {
                    print("Unexpected bridge commands")
                    exit(1)
                }
                print("WKWebView passed 101 presses, 202 ignored repeats, 33308 batched strokes, 24 plates and modal input blocking, pause, resume and auto advance")
                exit(0)
            case .failure(let error):
                print(error as NSError)
                exit(1)
            }
        }
    }
}

let test = Test()
view.configuration.userContentController.add(test, name: "app")
view.navigationDelegate = test
let root = URL(fileURLWithPath: "build/ChopChop.app/Contents/Resources/web", isDirectory: true)
view.loadFileURL(root.appendingPathComponent("index.html"), allowingReadAccessTo: root)
DispatchQueue.main.asyncAfter(deadline: .now() + 20) { print("WKWebView timed out"); exit(2) }
app.run()
