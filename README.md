markdown
<div align="center">

# 🎧 Vid2Audio

**Convert video files to audio — fast, private, and 100% offline.**

[![Build & Release](https://github.com/jah2580-netizen/Vid2Audio/actions/workflows/build.yml/badge.svg)](https://github.com/jah2580-netizen/Vid2Audio/actions)
![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Offline](https://img.shields.io/badge/offline-ready-brightgreen)

[⬇️ Download](../../releases) · [Report a Bug](../../issues) · [Request a Feature](../../issues)

</div>

---

## What is Vid2Audio?

Vid2Audio is a lightweight desktop application that extracts the audio track from any video file and converts it to your choice of **MP3, WAV, or FLAC** — in seconds, with a single click.

Unlike web-based "converter sites," Vid2Audio runs **entirely on your computer**. Your videos are never uploaded, never touch a server, and never leave your machine. It's the safe way to convert files that contain personal, private, or sensitive content.

## ✨ Features

- 🎬 **Wide format support** — accepts MP4, MKV, MOV, WebM, AVI, and most other containers
- 🎵 **Three output formats** — MP3 (with selectable bitrate 128–320 kbps), WAV (lossless), FLAC (lossless, compressed)
- 📦 **Batch conversion** — drop multiple files at once and convert them all in one pass
- 🔒 **Privacy by design** — conversion happens locally via FFmpeg compiled to WebAssembly. No internet connection required, no telemetry, no uploads. Ever.
- 🎨 **Six themes** — Black, Dark, Light, Cyberpunk, Sunset, and Matrix, with an interactive particle background
- 🖥️ **Native Windows app** — single-click installer or portable executable, no runtime dependencies to install

## 📥 Installation

### Option A — Installer (recommended)
1. Download **`Vid2Audio Setup 1.0.0.exe`** from the [Releases page](../../releases)
2. Run it and follow the prompts
3. Launch **Vid2Audio** from your Start Menu or Desktop

### Option B — Portable
1. Download **`Vid2Audio 1.0.0.exe`** from the [Releases page](../../releases)
2. Double-click it. That's it — no installation required.

> **Note:** Windows SmartScreen may show a warning on first launch because the app is not code-signed. Click **"More info" → "Run anyway"** to proceed.

## 🚀 How to Use

1. **Add files** — drag & drop video files onto the window, or click it to browse
2. **Choose output** — pick your format (MP3 / WAV / FLAC) and quality
3. **Click ⚡ Convert All** — progress is shown per file
4. **Save** — pick where to save each converted audio file

## 🛠️ How It Works

Vid2Audio is built with [Electron](https://www.electronjs.org/) and uses [FFmpeg](https://ffmpeg.org/) compiled to WebAssembly, bundled directly with the application:

Video file → FFmpeg.wasm (in-browser, in-memory) → Audio blob → Saved to disk

Copy

The entire conversion pipeline runs inside the app's own sandboxed renderer — which is what makes true offline operation possible without shipping a native FFmpeg binary.

## 🔨 Building from Source

**Requirements:** [Node.js 20+](https://nodejs.org) and Windows (for building the installer).

```bash
# Clone the repository
git clone https://github.com/jah2580-netizen/Vid2Audio.git
cd Vid2Audio

# Install dependencies
npm install

# Run in development
npm start

# Build the Windows installer + portable exe
npm run dist
The finished installers are written to the installer/ directory.

❓ FAQ
Is my data safe?
Yes. There is no network code, no analytics, and no server component. Conversion is 100% local.

Why do I see "320 kbps — best" but the file sounds worse than the video?
MP3 is lossy — some quality is always discarded. For perfect quality, choose WAV or FLAC.

Does it work offline?
Completely. You can install and use it with Wi-Fi off.

📄 License
This project is licensed under the MIT License. FFmpeg is licensed under the LGPL/GPL — see ffmpeg.org for details.

🙏 Acknowledgments
FFmpeg — the audio conversion engine https://ffmpeg.org/
ffmpeg.wasm — WebAssembly distribution by Fabien Salathe https://ffmpeg.wasm/
Electron — the desktop app framework https://www.electronjs.org/
