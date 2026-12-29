// Usage: swift capture.swift <shortcut name> <output dir>
import Cocoa

func fail(_ message: String) -> Never {
    FileHandle.standardError.write(Data((message + "\n").utf8))
    exit(1)
}

func run(_ arguments: [String]) {
    let process = try! Process.run(URL(fileURLWithPath: "/usr/bin/env"), arguments: arguments)
    process.waitUntilExit()
    if process.terminationStatus != 0 {
        fail("Command failed: \(arguments.joined(separator: " "))")
    }
}

let arguments = CommandLine.arguments
if arguments.count != 3 {
    fail("Usage: swift capture.swift <shortcut name> <output dir>")
}
let (name, outputDirectory) = (arguments[1], arguments[2])

if !CGPreflightScreenCaptureAccess() || !AXIsProcessTrusted() {
    fail("Grant Screen Recording and Accessibility to the app running this shell (System Settings > Privacy & Security), then restart it.")
}

run(["shortcuts", "view", name])
run(["osascript", "-e", "tell application \"Shortcuts\" to activate"])
sleep(2)

let windows = CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as! [[String: Any]]
guard let window = windows.first(where: {
    $0[kCGWindowOwnerName as String] as? String == "Shortcuts" && $0[kCGWindowName as String] as? String == name
}) else {
    fail("No Shortcuts window titled '\(name)' on screen.")
}
let windowID = window[kCGWindowNumber as String] as! Int
let bounds = CGRect(dictionaryRepresentation: window[kCGWindowBounds as String] as! CFDictionary)!

// Left of center, so the scroll lands on the action list and not the action library sidebar
let scrollPoint = CGPoint(x: bounds.minX + bounds.width * 0.35, y: bounds.midY)
CGWarpMouseCursorPosition(scrollPoint)

func scroll(_ pixels: Int32) {
    let steps: Int32 = 10
    for _ in 0..<steps {
        let event = CGEvent(scrollWheelEvent2Source: nil, units: .pixel, wheelCount: 1, wheel1: pixels / steps, wheel2: 0, wheel3: 0)!
        event.location = scrollPoint
        event.post(tap: .cghidEventTap)
        usleep(20_000)
    }
    sleep(1)
}

try! FileManager.default.createDirectory(atPath: outputDirectory, withIntermediateDirectories: true)
scroll(100_000)

var previousCapture: Data?
for page in 1...40 {
    let path = "\(outputDirectory)/\(page).png"
    run(["screencapture", "-x", "-o", "-l\(windowID)", path])
    let capture = FileManager.default.contents(atPath: path)!
    if capture == previousCapture {
        try! FileManager.default.removeItem(atPath: path)
        exit(0)
    }
    print(path)
    previousCapture = capture
    scroll(-Int32(bounds.height * 0.6))
}
fail("Still scrolling after 40 captures. Split the states into smaller shortcuts.")
