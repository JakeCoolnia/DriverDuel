<p align="center">
  <img src="docs/banner.svg" alt="DriverDuel for NVIDIA: find the best graphics driver for your PC" width="100%">
</p>

<p align="center">
  <a href="https://github.com/JakeCoolnia/DriverDuel/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/JakeCoolnia/DriverDuel?style=for-the-badge&color=4aa8ff&label=Latest"></a>
  <a href="https://github.com/JakeCoolnia/DriverDuel/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/JakeCoolnia/DriverDuel/total?style=for-the-badge&color=ff8a3d&labelColor=1d2333&label=Downloads"></a>
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?style=for-the-badge&logo=windows11&logoColor=white">
  <a href="LICENSE"><img alt="Licence: GPL-3.0" src="https://img.shields.io/badge/Licence-GPL--3.0-4caf50?style=for-the-badge"></a>
  <a href="https://github.com/JakeCoolnia/DriverDuel-source"><img alt="Source code" src="https://img.shields.io/badge/Source-Open-1d2333?style=for-the-badge&logo=github"></a>
</p>

<p align="center">
  <b>DriverDuel</b> is a free Windows app that tests each graphics driver you install with the same benchmarks and stress tests,<br>
  then ranks them on a leaderboard by real frame times: 1% lows first, then average FPS and 0.1% lows.
</p>

<p align="center">
  <a href="https://github.com/JakeCoolnia/DriverDuel/releases/latest"><img alt="Download DriverDuel for Windows" src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F%20%20Download%20for%20Windows-4aa8ff?style=for-the-badge"></a>
</p>

<p align="center">
  <img src="docs/showcase.gif" alt="A short tour of DriverDuel: running a test, the leaderboard, benchmark charts and the numbers for each benchmark" width="92%">
</p>

> [!NOTE]
> All screenshots use DriverDuel's **demo results**. The drivers and numbers are made up.

---

## 📑 Contents

- **[Highlights](#-highlights)**
- **[Get started](#-get-started)**
- **[A tour of DriverDuel](#-a-tour-of-driverduel)**: [Results](#-results) · [Testing](#️-testing) · [Settings](#️-settings)
- **[Privacy and security](#️-privacy-and-security)**
- **[FAQ](#-faq)**
- **[Licence and source code](#-licence-and-source-code)** · **[Independent app](#️-independent-app)**

---

## ✨ Highlights

<table>
  <tr>
    <td align="center" width="50%">🏆 <b>A leaderboard of your drivers</b><br><sub>Every driver you test, ranked, with a "Best driver" pick</sub></td>
    <td align="center" width="50%">📉 <b>Real frame times</b><br><sub>Average FPS, 1% and 0.1% lows from PresentMon</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🔥 <b>Stability tests</b><br><sub>Watches for crashes, driver resets and hardware errors</sub></td>
    <td align="center" width="50%">⚖️ <b>Fair comparisons</b><br><sub>Spots capped runs, other programs using the GPU and results measured differently</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🎯 <b>Clean measurements</b><br><sub>Counts only once the benchmark has started and frames are steady</sub></td>
    <td align="center" width="50%">📊 <b>Charts and frame-time graphs</b><br><sub>Every driver against your baseline, run by run</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🧭 <b>Drift check</b><br><sub>Reminds you to re-test after Windows updates or as results age</sub></td>
    <td align="center" width="50%">🙌 <b>Hands off your drivers</b><br><sub>You install drivers. It never installs or removes them</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">⏱️ <b>Time left</b><br><sub>A whole-test progress bar and an estimate of when it ends</sub></td>
    <td align="center" width="50%">📝 <b>Saved test logs</b><br><sub>Every test's log, kept with its results to read, copy or save</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🔔 <b>Test-finished notification</b><br><sub>A Windows notification when a test finishes, stops or fails. Click it for the log</sub></td>
    <td align="center" width="50%">🧩 <b>Stutters and their causes</b><br><sub>Every stutter listed with when it happened, its likely cause, and a fix tip when there's a simple one</sub></td>
  </tr>
</table>

Plus FurMark 2 (OpenGL and Vulkan), Unigine Heaven and Superposition with up to 4 sets of settings each, score weights you can change, **Retest unsure benchmarks**, a checklist of the driver installers you've downloaded, and Dark, Midnight, Graphite and Light themes. DriverDuel keeps your PC awake during a test, updates itself, and shows what's new after each update.

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

---

## 💻 Get started

1. Download **`DriverDuel-Setup-x.y.z.exe`** (about 110 MB) from the [latest release](https://github.com/JakeCoolnia/DriverDuel/releases/latest).
2. Run it. If Windows says **"Windows protected your PC"**, click **More info → Run anyway**. If it says **"Smart App Control blocked an app"**, see [the FAQ](#smart-app-control).
3. It installs for your Windows account only and adds Start menu and desktop shortcuts.
4. Open DriverDuel. Windows asks for admin **every time**, because recording frame times needs it.
5. Install any missing benchmark tools. **Settings → Tools** has a **Download** button for each, which opens its official page in your browser.
6. Install the driver you want to test, open **Run test**, pick your benchmarks and press **Start test**. Install the next driver and test again.

| Tool | Get it from | Used for |
|---|---|---|
| PresentMon | [github.com/GameTechDev/PresentMon](https://github.com/GameTechDev/PresentMon/releases) (the console `.exe`, not the `.msi`) | Needed |
| FurMark 2 | [geeks3d.com/furmark](https://www.geeks3d.com/furmark/downloads/) | Benchmark and stress test |
| Unigine Heaven 4.0 | [benchmark.unigine.com/heaven](https://benchmark.unigine.com/heaven) (free edition) | Benchmark and optional stress test |
| Unigine Superposition | [benchmark.unigine.com/superposition](https://benchmark.unigine.com/superposition) (free edition) | Benchmark |
| 7-Zip | [7-zip.org](https://www.7-zip.org/download.html) | Optional, for the driver folder |

Install each tool to its default folder and DriverDuel finds it by itself, or point to it with **Choose…**.

**Requirements:** Windows 10 or 11 (64-bit) and an NVIDIA graphics card. DriverDuel was built and tested on a GeForce RTX card. Turn off V-Sync and frame limiters while testing, or every driver scores the same.

See what's changed in each version in the [changelog](CHANGELOG.md). Found a bug or have an idea? [Open an issue](https://github.com/JakeCoolnia/DriverDuel/issues).

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

---

## 🧭 A tour of DriverDuel

<p align="center"><img src="screenshots/themes.png" alt="The leaderboard in the Dark, Midnight, Graphite and Light themes" width="100%"></p>

Click a page below to see what it does.

### 📊 Results

<details>
<summary><b>🏆 Leaderboard</b>: every driver you've tested, best first</summary>

<br>

- **A score for each driver** against the baseline you pick (100 = same as the baseline). By default it's 50% 1% low, 30% average FPS and 20% 0.1% low.
- **Ties are called ties.** Differences smaller than the run-to-run noise show as **tie**, so you don't chase a 0.3% win.
- **Ranked on the same benchmarks.** Every driver is ranked only on the benchmarks they all have, and a banner says which ones count.
- **A stability badge** for each driver: Pass, Warning, Fail or Not tested. A driver that has ever failed can never be **Best driver**.
- **Results measured differently are flagged.** 1.0.6 changed where each run's count starts, which moved some numbers a little. Where drivers were measured different ways and it shows, the leaderboard says which, by how much, and what to do.
- **By benchmark** charts under the leaderboard show every driver's average, 1% and 0.1% lows side by side.

<img src="screenshots/by-benchmark.png" alt="By benchmark charts for FurMark, Heaven and Superposition" width="100%">
</details>

<details>
<summary><b>📊 Driver details</b>: each benchmark, and every frame of a run</summary>

<br>

- **Every benchmark** with its runs, min, average and max FPS, 1% and 0.1% lows, spread, **Stutters / min**, **Steady** frames and the difference from the baseline.
- **Frame times** for a run, next to the baseline's: slowest frame, spikes, stutters a minute, steady frames, frame count, and bars for the average, 1% and 0.1% lows.
- **FPS over the run**, with each run's 1% low as a dashed line. The further the line sits below its curve, the more uneven the frames.
- **Slow frames** are marked under the chart: grey dots are the benchmark's own scene changes (in every run, so not counted), triangles are stutters. Hover one for its likely cause, and **Likely causes of slow frames** lists them: the GPU was busy, it was waiting on the game or CPU, its clock had dropped, or only the first run had them (shaders being built).
- **Stutters**: every stutter of a driver on a benchmark, in a list under the chart: which run, when, how long the frame took, the likely cause, why DriverDuel thinks so, and a fix tip when there's a simple one (suggestions only: it never changes a setting). Click a stutter and the chart jumps to it. On top of the causes above: **This driver** (slow at the same spot only on this driver, smooth on the baseline), **Another window** came to the front, a **Windows event** (Windows Update, a Defender scan, a driver or hardware report), or a busy background program, by name.
- **Stalls** are explained: one at the same point in every run is part of the benchmark; one only in this run was most likely something else on the PC.
- **Leave out** a run or a whole test that ran while something else was using the PC. It stays listed with its numbers and graph but doesn't count, and **Count again** puts it back. **Delete** removes it for good, and **Show all** lists every run.
- **Every test's log**: **Tests → Log** shows what happened during that test, line by line, to read, copy or save as a text file.

<img src="screenshots/test-log.png" alt="A test's saved log in a driver's details" width="100%">

<img src="screenshots/driver-detail.png" alt="A driver's benchmarks with frame times compared with the baseline" width="100%">

<img src="screenshots/frame-times.png" alt="Frame times and FPS over the run for Unigine Heaven" width="100%">

<img src="screenshots/stutters.png" alt="The Stutters list: each stutter with its run, time, likely cause and fix tip" width="100%">
</details>

### ▶️ Testing

<details>
<summary><b>▶️ Run test</b>: pick benchmarks and a stress test, then start</summary>

<br>

- **Benchmarks:** FurMark 2 (OpenGL and Vulkan), Unigine Heaven 4.0 and Unigine Superposition, each with a **Settings** button for resolution, API, quality and more. **Add another set of settings** runs the same benchmark again with other settings, up to 4 sets.
- **Test length:** **Quick** makes FurMark runs shorter. Heaven and Superposition always run their own fixed length.
- **Stability test:** Quick, Standard or Long, with an optional Heaven leg.
- **A ready check** before it starts: programs using 5% or more of the GPU are listed, with **Check again**, **Start anyway** and **Cancel**.
- **Live view** while it runs: FPS now, min, average and max so far, a whole-test progress bar and the time left. After a restart, the page shows the last test's log.
- **A Windows notification** when the test finishes, stops or fails, with the result or the reason. Click it and DriverDuel opens on its log (Windows asks for admin first, as when DriverDuel starts).
- **Retest these** lists benchmarks worth running again, because their runs disagree or they're too close to call, and reruns only those.

<img src="screenshots/run-test.png" alt="The Run test page" width="100%">
</details>

<details>
<summary><b>🔥 Stability test</b>: 2 × 10, 30 or 60 minutes of stress</summary>

<br>

After the benchmarks, FurMark runs in OpenGL and then Vulkan, for 10 minutes each (**Quick**), 30 (**Standard**) or 60 (**Long**). Tick **Also stress with Unigine Heaven** to add a game-like third leg.

| Result | What causes it |
|---|---|
| **Fail** | A driver reset, an `nvlddmkm` error, a GPU hang, a blue screen, an unexpected restart, an uncorrected hardware error, the benchmark crashing, or no new frames for 10 seconds |
| **Warning** | Corrected hardware errors, `nvlddmkm` warnings, or a single frame over half a second |
| Not counted | Heat or power throttling (recorded and shown), and hardware errors from devices that aren't on the graphics card's link |

Every benchmark run is checked against the Windows Event Log too. If the PC crashes mid-test, DriverDuel finds out the next time it starts and fails that test.
</details>

### ⚙️ Settings

<details>
<summary><b>⚙️ Settings</b>: themes, tools, score weights and the drift check</summary>

<br>

- **Four themes** (Dark, Midnight, Graphite and Light) and four highlight colours. Chart colours were checked for colour blindness and contrast in each.
- **Tools:** where each benchmark tool was found, with **Download** and **Choose…**.
- **Test settings:** resolution, run lengths and how many runs count.
- **Score:** change how much the 1% low, average and 0.1% low count. Every driver is re-ranked straight away, with nothing to test again.
- **Drift check:** a reminder to re-test your baseline when its results are old or Windows has been updated since.
- **Notifications**: turn the test-finished notification on or off.
- **Updates**: install silently when DriverDuel closes, or straight away with **Restart to update**, and see **What's new** again.
- **Add desktop shortcut**, which opens DriverDuel as admin straight away.

<img src="screenshots/settings.png" alt="Settings: themes and tools" width="100%">
</details>

<details>
<summary><b>🔬 How a test works</b>: what makes the numbers fair</summary>

<br>

1. You install a driver yourself. DriverDuel reads its version with `nvidia-smi` and tags every result with it.
2. Each benchmark gets **1 warm-up run** (not counted) and **3 counted runs**. If the runs are more than 3% apart, up to 2 more are added.
3. **Counting starts when the benchmark has really started**: its own start signal, then 3 seconds of steady frames. Loading screens, the switch to full screen and clocks still ramping up are left out.
4. PresentMon records every frame. DriverDuel works out min, average and max FPS and the 1% and 0.1% lows. `nvidia-smi` records clocks, temperature, power and load every half second.
5. **Capped runs are kept apart.** If FPS sits at a limit or your refresh rate, the run is flagged **capped?** and isn't scored.
6. **Other programs are named.** If another window is active, or another program uses the GPU during a run, the run gets a warning saying which.
7. **The PC and the screen stay awake** while a test runs. Nothing in Windows' power settings changes.
8. **If the driver changes part-way through**, none of that session's results count.

Don't click or type anything until the test ends: full-screen benchmarks lose the screen when another window is active.
</details>

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

---

## 🛡️ Privacy and security

**The short version:** everything stays on your PC. DriverDuel has no server and no account, and sends no data anywhere. It only goes online to check GitHub for updates.

### 🔌 The big picture

```mermaid
flowchart LR
  subgraph PC["💻 Your PC"]
    UI["📈 DriverDuel"] --> Bench["🎮 Benchmarks<br/>FurMark · Heaven · Superposition"]
    UI --> PM["⏱️ PresentMon<br/>frame times"]
    UI --> SMI["🌡️ nvidia-smi<br/>driver, clocks, temperature"]
    UI --> EL["📋 Windows Event Log<br/>resets, crashes, errors"]
    UI --- DB[("💾 Your results<br/>%APPDATA%\DriverDuel")]
  end
  UI -.->|"checks for updates"| GH["🐙 GitHub Releases"]
```

### 🙌 What it never does

- **Never installs, removes or rolls back drivers.** You install each driver yourself.
- **Never downloads benchmark tools.** **Download** opens the tool's official page in your browser.
- **Never runs your driver installers.** The driver folder only reads each installer's version and signature (with 7-Zip, if you have it, to look inside).
- **Never changes Windows' power settings.** It asks Windows to keep the PC awake during a test, and that ends with the test.

### 🔑 Why it runs as admin

PresentMon needs admin rights to record frame times, so the installed app always opens as admin and Windows asks (UAC) each time. As admin, DriverDuel also reads the Event Log for driver resets and crashes, and the GPU time each program uses, to warn about anything that interfered. It refuses to start if it's launched with remote-debugging switches, so nothing can attach to it and borrow those rights.

The installer also registers a `driverduel://` link for your Windows account, so clicking DriverDuel's notification opens it, through the same admin prompt. The link can only open DriverDuel on its Run test page, and uninstalling removes it.

### 🌐 What DriverDuel connects to

| Service | Why | When |
|---|---|---|
| GitHub | Checking for and downloading updates | At start and every 6 hours |
| Benchmark websites | Opened **in your browser**, only when you click **Download** | When you ask |

There's **no DriverDuel server**, no analytics and no tracking.

### 💾 What stays on your PC

Your results live in `%APPDATA%\DriverDuel\results.db`, and are kept when you update or uninstall. DriverDuel keeps every run's raw numbers and each test's log, which is why new score weights re-rank every driver straight away. To explain stutters, each run also saves which other windows came to the front, the busiest other program each second, and Windows Update or Defender activity from Windows' Event Log; these stay in the same file and are never sent anywhere. Heaven gets a fresh settings file in DriverDuel's own folder each run. Heaven and Superposition still write their own small log files into their own folders.

### 🔄 Automatic updates

DriverDuel checks GitHub for a new version at start and every 6 hours, and downloads it quietly, never during a test. It installs silently when you close DriverDuel, with no installer window, and doesn't reopen by itself. **Restart to update** in **Settings → Updates** installs it straight away, and you can turn off installing on close there. Afterwards a **What's new** card at the top of the leaderboard lists what changed.

<img src="screenshots/whats-new.png" alt="What's new card on the leaderboard after an update" width="100%">

### 🔍 Check it yourself

- The full source is public at **[DriverDuel-source](https://github.com/JakeCoolnia/DriverDuel-source)**.
- Download DriverDuel only from the [releases page](https://github.com/JakeCoolnia/DriverDuel/releases/latest). Each file there shows its **sha256** fingerprint. To check your download hasn't been changed, run this in PowerShell in the folder you downloaded to and check that the two match:

  ```powershell
  Get-FileHash DriverDuel*.exe
  ```

  Upper or lower case doesn't matter. If they don't match, don't run the file.

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

---

## ❓ FAQ

<details>
<summary><b>Is DriverDuel made by NVIDIA?</b></summary>

No. DriverDuel is an independent app. See the [notice below](#️-independent-app).
</details>

<details>
<summary><b>Does it install drivers for me?</b></summary>

No, on purpose. You install each driver yourself (with NVIDIA's installer, or however you like), and DriverDuel detects which one is installed and tags the results with it.
</details>

<details>
<summary><b>Does it work with AMD or Intel graphics?</b></summary>

Not at the moment. DriverDuel reads the driver version and GPU readings with NVIDIA's `nvidia-smi`, so it needs an NVIDIA card and driver. On a PC without one it says **No NVIDIA driver found**.
</details>

<details id="smart-app-control">
<summary><b>Why does Windows warn me, or block the installer?</b></summary>

DriverDuel isn't code-signed yet, so Windows treats it as coming from an unknown publisher. You can [check the file's fingerprint](#-check-it-yourself) first.

- **"Windows protected your PC"** (SmartScreen): click **More info → Run anyway**. This warning fades as more people install DriverDuel.
- **"Smart App Control blocked an app"**: Smart App Control is a Windows 11 setting that blocks every app that isn't code-signed, and it has no **Run anyway** button. While it's on, Windows won't run the installer or DriverDuel itself. It's only ever on for PCs that started with a fresh install of Windows 11, and most turn it off by themselves after a trial period. To check, open **Windows Security → App & browser control → Smart App Control settings**. The only way to install DriverDuel on that PC is to turn it **Off**. Think about it first: it's a security feature, and on some versions of Windows you can't turn it back on without reinstalling Windows.

If DriverDuel is already installed and working, neither affects you, and updates keep working as normal.
</details>

<details>
<summary><b>Why does it ask for admin every time?</b></summary>

PresentMon, which records every frame, needs admin rights. See [why it runs as admin](#-why-it-runs-as-admin).
</details>

<details>
<summary><b>Why does every driver score the same?</b></summary>

Something is capping your frame rate, such as V-Sync or a frame limiter. DriverDuel flags those runs as **capped?** and leaves them out of the score. Turn the cap off while testing.
</details>

<details>
<summary><b>How long does a test take?</b></summary>

Both FurMark benchmarks take about 8½ minutes, or about 5 on **Quick**. Heaven and Superposition run their own fixed length (about 4½ and 3 minutes a run), with a warm-up and 3 counted runs each. The stability test adds 2 × 10, 30 or 60 minutes. The Run test page shows the time left.
</details>

<details>
<summary><b>Can I use my PC while it tests?</b></summary>

Best not. Full-screen benchmarks lose the screen when another window is active, and other programs change the results. DriverDuel warns you when something interfered, and stops the test if FPS becomes capped part-way through.
</details>

<details>
<summary><b>Wasn't it called GPU Driver Tester?</b></summary>

Yes, until 1.0.3. From 1.0.4 your results move by themselves to the new `%APPDATA%\DriverDuel` folder.
</details>

<details>
<summary><b>How do I remove everything?</b></summary>

Uninstall it from **Settings → Apps → Installed apps → DriverDuel**. Your results are kept in case you reinstall; to remove those too, delete the `%APPDATA%\DriverDuel` folder.
</details>

<details>
<summary><b>Does it cost anything?</b></summary>

No. DriverDuel is free and open source under the GPL-3.0 licence.
</details>

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

---

## 📜 Licence and source code

DriverDuel is free software, licensed under the [GNU General Public License v3.0 or later](LICENSE). You're free to use, study, share and change it, as long as any version you share stays under the same licence with its source code available. It comes with no warranty.

The full source is at **[JakeCoolnia/DriverDuel-source](https://github.com/JakeCoolnia/DriverDuel-source)**, with every detail of how tests are run and scored.

---

## ⚠️ Independent app

DriverDuel isn't made, endorsed or supported by NVIDIA, Geeks3D, Unigine or Intel. NVIDIA and GeForce are trademarks of NVIDIA Corporation. FurMark, Heaven, Superposition and PresentMon belong to their owners.

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

<p align="center"><sub>Made by <a href="https://jclabs.pages.dev/">JC Labs</a> for PC gamers who want the best driver, not just the newest. · <a href="https://jclabs.pages.dev/driverduel/">Website</a></sub></p>
