#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash scripts/build.sh
build/ChopChop.app/Contents/MacOS/ChopChop --smoke-test

xcrun swift tests/webkit.swift
