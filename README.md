<p align="center"><img src="icon.png" width="96" alt="DriverDuel icon"></p>

<h1 align="center">DriverDuel</h1>

<p align="center">Find the best graphics driver for your PC.<br>
<a href="https://github.com/JakeCoolnia/DriverDuel/releases/latest"><b>Download for Windows</b></a> · <a href="https://jclabs.pages.dev/driverduel">Website</a> · <a href="https://github.com/JakeCoolnia/DriverDuel-source">Source code</a></p>

DriverDuel is a free Windows app that tests each graphics driver you install with the same benchmarks and stress tests, then ranks them on a leaderboard by real frame times: 1% lows first, then average FPS and 0.1% lows.

![Leaderboard](screenshots/leaderboard.png)

## What it does

- **Leaderboard of your drivers**, with a "Best driver" pick and the difference from your baseline driver.
- **Real frame times** recorded with PresentMon: average, 1% and 0.1% lows, stutters and the slowest frame, plus an FPS graph of each run.
- **Benchmarks**: FurMark 2 (OpenGL and Vulkan), Unigine Heaven and Unigine Superposition, each with its own settings.
- **Stability test** that watches for crashes, driver resets and hardware errors.
- **Fair comparisons**: spots capped runs, other programs using the graphics card, and results that drift over time.
- **Time left** for the whole test, and themes (Dark, Midnight, Graphite, Light).

| Run a test | Light theme |
|---|---|
| ![Run test](screenshots/run-test.png) | ![Light theme](screenshots/theme-light.png) |

DriverDuel **never installs, removes or rolls back drivers**. You install drivers yourself; the app detects the version and tests it.

## Install

1. Download `DriverDuel-Setup-<version>.exe` from the [latest release](https://github.com/JakeCoolnia/DriverDuel/releases/latest) and run it.
2. The installer isn't code-signed, so Windows SmartScreen may warn the first time: choose **More info → Run anyway**.
3. The app opens as admin (Windows asks every time), because recording frame times needs it.

Updates download in the background (never during a test) and install when you press **Restart to update**.

## Requirements

- Windows 10 or 11 (64-bit)
- Built and tested on an NVIDIA GeForce RTX graphics card
- Free tools, which the app links to but never downloads itself: FurMark 2, Unigine Heaven 4.0, Unigine Superposition and PresentMon

## Privacy

No account, no analytics, no tracking. Results stay on your PC. The app only goes online to check GitHub for updates.

## Licence

GPL-3.0-or-later. Made by JC Labs. NVIDIA and GeForce are trademarks of NVIDIA Corporation; DriverDuel isn't made or endorsed by NVIDIA, Geeks3D or Unigine.
