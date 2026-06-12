# NIXIE — The Offline AI Desk Assistant

[![Hardware: ESP32-S3](https://img.shields.io/badge/Hardware-ESP32--S3-orange.svg)](#)
[![AI: 100% Local Whisper](https://img.shields.io/badge/AI-100%25%20Local%20Whisper-emerald.svg)](#)
[![Privacy: Air-Gapped / No Cloud](https://img.shields.io/badge/Privacy-Air--Gapped-blue.svg)](#)

NIXIE is a dedicated, physical desk assistant built for complete privacy, focus, and utility. It processes voice commands entirely on-device, offering instant calculations, focus sessions, and desk routines without external APIs, always-listening microphones, or cloud subscriptions.

---

## The Vision
Modern voice assistants have become cloud-dependent, subscription-driven black boxes that compromise your privacy and demand your attention. 

NIXIE is designed under a different philosophy:
- **Tactile Over Always-Listening**: NIXIE only listens when you physically press the control button.
- **Calm Interface**: Output is rendered directly on a minimal, glanceable OLED display on your desk or sent to a private companion dashboard on your local machine.
- **Air-Gapped Privacy**: Speech processing happens locally on your computer. Your voice never leaves your room.

---

## Architecture Flow
NIXIE coordinates physical hardware inputs with a local companion server to process language requests locally:

```
[ User Speaks ] 
       │
       ▼  (Push-to-Talk)
┌──────────────┐
│  NIXIE Device│  <-- ESP32-S3 Hardware Controller
└──────┬───────┘
       │  (USB-C / Wi-Fi)
       ▼
┌──────────────┐
│  Local PC    │  <-- Companion Service
└──────┬───────┘
       │  (On-Device Processing)
       ▼
┌──────────────┐
│  Local LLM / │
│  Whisper AI  │  <-- Speech-to-Text & Command Inference
└──────┬───────┘
       │
       ▼  (Feedback)
[ Action Output ] 
  • Focus chime trigger
  • OLED status display
  • Graph rendered on Web Dashboard
```

---

## Core Capabilities

1. **🎙️ Voice Commands**
   Speak naturally. NIXIE streams audio to your local companion machine only while the mechanical push-to-talk button is held down.

2. **⏱️ Timers & Reminders**
   Queue quick countdowns and task nudges. Progress is updated continuously on the hardware OLED screen so you don't have to keep browser tabs open.

3. **🍅 Pomodoro & Focus Blocks**
   Initiate work intervals. NIXIE controls desk lighting or plays a physical chime when a cycle ends, keeping you in flow state without digital notifications.

4. **📐 Local Math & Graphing**
   Solve math expressions instantly. Complex plots (e.g., `y = x²`) are compiled locally and immediately visualised on the companion web interface.

5. **💻 Companion Web Dashboard**
   A light, local dashboard accessible via your browser to inspect command history, view rendered equations, compile logs, and configure hardware pins.

---

## Hardware Specifications

- **Microcontroller**: ESP32-S3 (Dual-core Xtensa LX7, Wi-Fi & Bluetooth 5.0)
- **Display**: 128x64 Monochrome OLED Screen (tactile status, timers, and readouts)
- **Inputs**: Solid mechanical switch (Push-to-talk), multi-directional calibration encoder
- **Audio**: Built-in I2S microphone (ADC sampling) & mini audio amplifier with magnetic speaker buzzer
- **Interface**: USB-C for programming, serial communication, and low-latency power

---

## Getting Started

### 1. Hardware Assembly
- Flash the ESP32-S3 firmware directory (`/firmware`) using Arduino IDE or PlatformIO.
- Connect your NIXIE controller to your workstation using a high-quality USB-C cable.

### 2. Companion Server Setup
Ensure you have Python 3.10+ and a local CUDA-compatible environment (optional but recommended for speed).

```bash
# Clone the repository
git clone https://github.com/yourproject/nixie.git
cd nixie/companion

# Install dependencies (Whisper AI, local LLM interface)
pip install -r requirements.txt

# Start the local speech processing server
python main.py
```

### 3. Launching the Web Dashboard
NIXIE's landing page and companion dashboard is built with Next.js and Tailwind CSS.

```bash
# Navigate to dashboard app
cd ../landingpage

# Install dependencies and start server
pnpm install
pnpm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view local statistics, settings, and active graphs.

---

## Philosophy & Security
NIXIE is designed to be **immutable** by cloud vendors. It has **no network dependencies** outside of your local network:
- No telemetry or audio analytics are collected.
- Compatible with fully air-gapped workstations.
- All code is open-source under the MIT license.
