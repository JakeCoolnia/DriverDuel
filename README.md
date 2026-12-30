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
  then ranks them on a leaderboard by real frame times: 1% lows first, then average FPS and 0.1% lows.<br>
  It also finds stutters, in those tests and in the games you play, and shows their likely causes.
</p>

<p align="center">
  <a href="https://github.com/JakeCoolnia/DriverDuel/releases/latest"><img alt="Download DriverDuel for Windows" src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F%20%20Download%20for%20Windows-4aa8ff?style=for-the-badge"></a>
</p>

<p align="center">
  <img src="docs/showcase.gif" alt="A short tour of DriverDuel: running a test, the leaderboard, Stutter Detection and the graph of a watched game" width="92%">
</p>

> [!NOTE]
> All screenshots use DriverDuel's **demo results**. The drivers, games and numbers are made up.

---

## 📑 Contents

- **[Highlights](#-highlights)**
- **[Get started](#-get-started)**
- **[A tour of DriverDuel](#-a-tour-of-driverduel)**: [Results](#-results) · [Stutters](#-stutters) · [Testing](#️-testing) · [Settings](#️-settings)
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
    <td align="center" width="50%">🧩 <b>Stutter Detection</b><br><sub>Every stutter with its likely cause, and a What to fix list when there's something to try</sub></td>
    <td align="center" width="50%">🎮 <b>Watch a game</b><br><sub>Play as normal, then see when it stuttered and the likely causes</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🔬 <b>Deep tracing</b><br><sub>Checks Windows' own kernel events for what else happened at each stutter</sub></td>
    <td align="center" width="50%">📖 <b>Step-by-step guides</b><br><sub>The Introduction page covers testing drivers and finding stutters</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🧭 <b>Results check</b><br><sub>Reminds you to re-test after Windows updates or as results age</sub></td>
    <td align="center" width="50%">🙌 <b>Hands off your drivers</b><br><sub>You install drivers. It never installs or removes them</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">⏱️ <b>Time left</b><br><sub>A whole-test progress bar and an estimate of when it ends</sub></td>
    <td align="center" width="50%">📝 <b>Saved test logs</b><br><sub>Every test's log, kept with its results to read, copy or save</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%">🔔 <b>Notifications</b><br><sub>Windows tells you when a test or a watched game ends. Click for the details</sub></td>
    <td align="center" width="50%">📂 <b>Driver folder</b><br><sub>The installers you've downloaded, who signed them and which still need a test</sub></td>
  </tr>
</table>

Plus FurMark 2 (OpenGL and Vulkan), Unigine Heaven and Superposition with up to 4 sets of settings each, score weights you can change, **Retest unsure benchmarks**, and Dark, Midnight, Graphite and Light themes. DriverDuel keeps your PC awake during a test, updates itself, and shows what's new after each update.

<p align="right"><sub><a href="#-contents">↑ Back to contents</a></sub></p>

---

## 💻 Get started

1. Download **`DriverDuel-Setup-x.y.z.exe`** (about 110 MB) from the [latest release](https://github.com/JakeCoolnia/DriverDuel/releases/latest).
2. Run it. If Windows says **"Windows protected your PC"**, click **More info → Run anyway**. If it says **"Smart App Control blocked an app"**, see [the FAQ](#smart-app-control).
3. If it asks who to install it for, keep **Only for me**. It adds Start menu and desktop shortcuts.
4. Open DriverDuel. Windows asks for admin **every time**, because recording frame times needs it. The first time, it opens on the **Introduction** page, which has step-by-step guides.
5. Get PresentMon and at least one benchmark. **Settings → Tools** has a **Download** button for each missing tool, which opens its official page in your browser. Install the benchmarks and press **Check again**. PresentMon is a single file with nothing to install: press **Choose…** and pick the `.exe` you downloaded.
6. Install the driver you want to test, open **Run test**, tick your benchmarks and press **Start test**. Install the next driver and test again.
7. Looking for stutters in a game instead? Open **Stutter Detection** and press **Choose a game**. That only needs PresentMon.

| Tool | Get it from | Used for |
|---|---|---|
| PresentMon | [github.com/GameTechDev/PresentMon](https://github.com/GameTechDev/PresentMon/releases) (the console `.exe`, not the `.msi`). Get 2.3.1 or newer for the best stutter causes | Needed |
| FurMark 2 | [geeks3d.com/furmark](https://www.geeks3d.com/furmark/downloads/) | Benchmark and stress test |
| Unigine Heaven 4.0 | [benchmark.unigine.com/heaven](https://benchmark.unigine.com/heaven) (free edition) | Benchmark and optional stress test |
| Unigine Superposition | [benchmark.unigine.com/superposition](https://benchmark.unigine.com/superposition) (free edition) | Benchmark |
| 7-Zip | [7-zip.org](https://www.7-zip.org/download.html) | Optional, for the driver folder |

Install each benchmark to its default folder and DriverDuel finds it by itself. For PresentMon, or a tool kept somewhere else, press **Choose…** and pick its `.exe`.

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

- **A score for each driver** against the baseline you pick under **Compare with** (100 = same as the baseline). By default it's 50% 1% low, 30% average FPS and 20% 0.1% low.
- **The key facts beside the table**: the **Best driver** with its score, 1% low and stability, and anything you should know about the results.
- **Too close to call is shown as the same.** Differences smaller than the run-to-run noise show as **Same**, so you don't chase a 0.3% win.
- **Ranked on the same benchmarks.** Every driver is ranked only on the benchmarks they all have. If some are missing any, a notice says which ones count.
- **A stability badge** for each driver: Passed, Warning, Failed or Not tested. A driver that has ever failed can never be **Best driver**.
- **Changed** marks a driver whose results moved between tests. If it's your baseline, something else on the PC has probably changed, and DriverDuel suggests testing again.
- **Results measured differently are flagged.** 1.0.6 changed where each run's count starts, which moved some numbers a little. Where drivers were measured different ways and it shows, the leaderboard says which, by how much, and what to do.
- **By benchmark** charts under the leaderboard show every driver's average, 1% and 0.1% lows side by side.

<img src="screenshots/leaderboard.png" alt="The leaderboard, with the best driver in a panel beside the table" width="100%">

<img src="screenshots/by-benchmark.png" alt="By benchmark charts comparing each driver's average, 1% low and 0.1% low" width="100%">
</details>

<details>
<summary><b>📊 Driver details</b>: each benchmark, and every frame of a run</summary>

<br>

- **Every benchmark** with its runs, min, average and max FPS, 1% and 0.1% lows, spread, **Stutters / min**, **Steady** frames and the difference from the baseline.
- **Frame times** for a run, next to the baseline's: slowest frame, spikes, stutters a minute, steady frames, time lost, frame count, and bars for the average, 1% and 0.1% lows.
- **FPS over the run**, with each run's 1% low as a dashed line. The further the line sits below its curve, the more uneven the frames. Marks under the chart show stutters and the benchmark's own scene changes.
- **Stutters in one line**, with **Open in Stutter Detection** for the full list.
- **A run that stalled** when the driver's other runs didn't gets a note if it pulled the numbers down, with a button to its graph. Most likely something else on the PC interrupted it.
- **Leave out** a run or a whole test that ran while something else was using the PC. It stays listed with its numbers but doesn't count, and **Count again** puts it back. **Delete** removes it for good, and **Show all** lists every run.
- **Every test's log**: **Tests → Log** shows what happened during that test, line by line, to read, copy or save as a text file.

<img src="screenshots/driver-detail.png" alt="A driver's benchmarks with their numbers, and one run's frame times compared with the baseline" width="100%">

<img src="screenshots/frame-times.png" alt="A run's frame times compared with the baseline's" width="100%">

<img src="screenshots/test-log.png" alt="A test's saved log in a driver's details" width="100%">
</details>

### 🧩 Stutters

<details>
<summary><b>🧩 Stutter Detection</b>: every stutter, its likely cause and what to fix</summary>

<br>

- **One row for each driver and benchmark**, with its stutters, small hitches and uneven pacing a minute, and the time lost to stutters and small hitches. Lower is smoother.
- **What to fix** groups the tips, most stutters first. They're suggestions only: DriverDuel never changes a setting.
- **Click a row** for its graph and a list of its stutters (up to 100 for a benchmark): which run, when, how long the frame took, the likely cause, why DriverDuel thinks so, and a fix tip when there's something to try. Click a stutter to see it on the graph.

| Number | What it counts |
|---|---|
| **Stutters** | Frames at least 3× as long as the frames around them and at least 3 screen refreshes long, so you'd see them. Slow frames in a row count once |
| **Small hitches** | Slow frames too short to be a stutter |
| **Uneven pacing** | Stretches where frames swing fast-slow-fast-slow |
| **Time lost** | The extra time stutters and small hitches took, in milliseconds a minute |

The benchmark's own scene changes don't count. The stutter rule is new in 1.1.0, so **Stutters / min** doesn't compare with the numbers 1.0.9 showed. DriverDuel works older results out again with the new rule.

**Likely causes** include **Another window** coming to the front, a **Windows event** (Windows Update, a Defender scan, a driver or hardware report), a **Clock drop**, the **GPU** being busy, the GPU waiting on the **Game/CPU**, slow frames in the **First run only** (shaders being built), and **This driver** (slow at the same spot only on this driver, smooth on the baseline). If a background program was busy at the time, it's named. [Deep tracing](#deep-tracing) adds more. They're strong clues, not proof, and some stutters stay **Unknown**.

<img src="screenshots/stutter-detection.png" alt="The Stutter Detection page: watched games, a row for each driver and benchmark, and What to fix" width="100%">
</details>

<details>
<summary><b>🎮 Watch a game</b>: find stutters while you play</summary>

<br>

1. On **Stutter Detection**, press **Choose a game** and pick it from the programs with a window open. Or press **Browse for the .exe…**, pick the game's own `.exe` (not its launcher), then start the game.
2. Play as normal. Nothing shows over the game.
3. Close the game or press **Stop**. DriverDuel checks every frame, saves the watch, and a notification sums it up. A watch also stops by itself after 4 hours.

- **The same graph and stutter list** as a benchmark, with likely causes and its own **What to fix**.
- **Pauses of 2 seconds or more aren't counted**, such as loading screens, menus or the game in the background.
- **Frame generation** (such as DLSS's) shows as **On**, **Not detected** or, when DriverDuel couldn't tell, **Not known**. A kind that spaces its frames evenly can't be told apart from normal frames. With it on, frames are timed by when they reached the screen.
- **Nothing is added to the game, and its memory is never read.** PresentMon follows its frames through Windows' own event tracing.
- **Watched games** are never on the leaderboard, because no two sessions are the same. You can't watch a game and run a test at the same time.

<img src="screenshots/watch-graph.png" alt="A watched game's numbers and its FPS over time, with each stutter marked" width="100%">

<img src="screenshots/stutters.png" alt="A watched game's Stutters list: when each one happened, its likely cause, why, and a fix tip" width="100%">
</details>

<details id="deep-tracing">
<summary><b>🔬 Deep tracing</b>: what else the PC was doing at each stutter</summary>

<br>

While you watch a game, and during benchmark runs, DriverDuel reads Windows' own kernel events to see what else happened at each stutter. Benchmarks use a lighter set, so some causes only show for watched games.

| Likely cause | What it means | Looked for in |
|---|---|---|
| **Driver interrupts** | A driver kept a CPU busy. Its file is named, such as the Wi-Fi, network, USB, audio, storage or graphics driver | Benchmarks and games |
| **Slow disk** | The game, or another program, waited on the disk | Benchmarks and games |
| **Memory read from disk** | Windows had to read part of the game's memory back from disk | Benchmarks and games |
| **Video memory full** | Video memory was at least 95% full | Benchmarks and games |
| **CPU taken** | Another program ran on the game's CPU while the game was waiting | Games only |
| **Shaders being built** | The game was using the graphics driver's shader cache | Games only |
| **Firmware pause** | Every CPU went quiet at once, which the BIOS can cause | Games only |

Each comes with the evidence, how sure it is (**likely** usually means it explains at least half of the stutter's extra time, **possible** a smaller part; full video memory and firmware pauses are only ever **possible**), and a tip when there's something to try. Many stutters come from the game itself. When no cause fits, a watched game's stutter says **Nothing outside the game found** if the trace has everything around it and saw nothing that could explain it. Otherwise it says **Unknown**, with the reason.

Tested on and off with FurMark and Heaven, the lighter set made no difference to the scores. Superposition wasn't compared that way. Nothing is installed for it, and it stops when the test or watch does.
</details>

### ▶️ Testing

<details>
<summary><b>📖 Introduction</b>: step-by-step guides</summary>

<br>

Four short guides, each with a button to the page it's about: **Run a driver test**, **Make the test your own**, **Set up the driver folder and leaderboard**, and **Find stutters in a game**. DriverDuel opens on this page until you have a test result or a watched game.

<img src="screenshots/introduction.png" alt="The Introduction page with its step-by-step guides" width="100%">
</details>

<details>
<summary><b>▶️ Run test</b>: pick benchmarks and a stress test, then start</summary>

<br>

- **Benchmarks:** FurMark 2 (OpenGL and Vulkan), Unigine Heaven 4.0 and Unigine Superposition, each with a **Settings** button for its resolution and more: anti-aliasing for FurMark and Heaven, and API and quality for Heaven and Superposition. **Add another set of settings** runs the same benchmark again with other settings, up to 4 sets.
- **The panel beside them** shows the **Detected driver**, your test settings, the time needed and **Start test**.
- **Test length:** **Quick** makes FurMark runs shorter. Heaven and Superposition always run their own fixed length.
- **Stability test:** Quick, Standard, Long or Off, with an optional Heaven part.
- **A ready check** before it starts: programs using 5% or more of the GPU are listed, with **Check again**, **Start anyway** and **Cancel**.
- **Live view** while it runs: FPS now, min, average and max so far, a whole-test progress bar and the time left. After a restart, the page shows the last test's log.
- **A Windows notification** when the test finishes, stops or fails, with the result or the reason. Click it and DriverDuel opens on its log (Windows asks for admin first, as when DriverDuel starts).
- **Retest unsure benchmarks** lists the ones worth running again, because their runs disagree, they're too close to call or they were measured the older way. **Retest these** reruns only those.

<img src="screenshots/run-test.png" alt="The Run test page: the benchmarks, with the detected driver, test settings and Start test beside them" width="100%">
</details>

<details>
<summary><b>🔥 Stability test</b>: 2 × 10, 30 or 60 minutes of stress</summary>

<br>

After the benchmarks, FurMark runs in OpenGL and then Vulkan, for 10 minutes each (**Quick**), 30 (**Standard**) or 60 (**Long**). Tick **Also run Unigine Heaven in a loop** to add a third part that's closer to a game.

| Result | What causes it |
|---|---|
| **Failed** | A driver reset, an `nvlddmkm` error, a GPU hang, a blue screen, an unexpected restart, an uncorrected hardware error, the benchmark crashing, or no new frames for 10 seconds |
| **Warning** | Corrected hardware errors, `nvlddmkm` warnings, a single frame over half a second, or Windows' Event Log couldn't be read |
| Not counted | Heat or power throttling (recorded and shown), and hardware errors from devices that aren't on the graphics card's link |

Every benchmark run is checked against the Windows Event Log too. If the PC crashes mid-test, DriverDuel finds out the next time it starts and fails that test.
</details>

<details>
<summary><b>📂 Driver folder</b>: the drivers you've downloaded, and what's left to test</summary>

<br>

- **Choose the folder** where you keep your NVIDIA driver installers. Each one is listed with its version, file, who signed it, and whether it's **Not tested**, **Installed · ready to test** or **Tested**.
- **See what's next**: how many are tested, and which one to install next. Drivers left to do are on the leaderboard too, marked **Needs 1 benchmark test**.
- **Read only.** DriverDuel reads the files and never runs them. With 7-Zip installed, it also checks who signed the driver inside each installer.
- **Rescan** after you download another driver.

<img src="screenshots/driver-folder.png" alt="The Driver folder page: each installer with who signed it and whether it's tested, and how many are left" width="100%">
</details>

### ⚙️ Settings

<details>
<summary><b>⚙️ Settings</b>: themes, tools, score weights and the results check</summary>

<br>

A list on the left jumps to each section.

- **Appearance:** four themes (Dark, Midnight, Graphite and Light) and four highlight colours. Chart colours were checked for colour blindness and contrast in each.
- **Tools:** where each benchmark tool was found, with **Download** and **Choose…**.
- **Test settings:** resolution, run lengths and how many runs count.
- **Score:** change how much the 1% low, average and 0.1% low count. Every driver is re-ranked straight away, with nothing to test again.
- **Results check:** a reminder to re-test your baseline when its results are old or Windows has been updated since.
- **Notifications:** turn the notifications for finished tests and watched games on or off.
- **Updates:** install silently when DriverDuel closes, or straight away with **Restart to update**, and see **What's new** again.

<img src="screenshots/settings.png" alt="Settings, with the list of sections on the left" width="100%">

<img src="screenshots/whats-new.png" alt="The What's new card on the leaderboard after an update" width="100%">
</details>

<details>
<summary><b>🔬 How a test works</b>: what makes the numbers fair</summary>

<br>

1. You install a driver yourself. DriverDuel reads its version with `nvidia-smi` and tags every result with it.
2. The test starts with **one warm-up run** (not counted), then each benchmark gets **3 counted runs**. FurMark and Heaven stop after 2 when those match closely. If the runs are more than 3% apart, up to 2 more are added.
3. **Counting starts when the benchmark has really started**: its own start signal, then 3 seconds of steady frames. Loading screens, the switch to full screen and clocks still ramping up are left out.
4. PresentMon records every frame. DriverDuel works out min, average and max FPS and the 1% and 0.1% lows. `nvidia-smi` records clocks, temperature, power and load every half second.
5. **Capped runs are kept apart.** If FPS sits at a limit or your refresh rate, the run is flagged **Capped** and isn't scored.
6. **Other programs are named.** If another window is active, or another program uses the GPU during a run, the run gets a warning saying which.
7. **Stutters are checked too.** Each run is searched for stutters, and a light version of [deep tracing](#deep-tracing) looks for what else happened at each one.
8. **The PC and the screen stay awake** while a test runs. Nothing in Windows' power settings changes.
9. **If the driver changes part-way through**, none of that session's results count.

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
    UI --> PM["⏱️ PresentMon<br/>frame times of a benchmark<br/>or the game you watch"]
    UI --> SMI["🌡️ nvidia-smi<br/>driver, clocks, temperature,<br/>video memory"]
    UI --> EL["📋 Windows Event Log<br/>resets, crashes, errors,<br/>updates and scans"]
    UI --> DT["🔬 Deep tracing<br/>Windows kernel events<br/>during a test or watch"]
    UI --- DB[("💾 Your results and watched games<br/>%APPDATA%\DriverDuel")]
  end
  UI -.->|"checks for updates"| GH["🐙 GitHub Releases"]
```

### 🙌 What it never does

- **Never installs, removes or rolls back drivers.** You install each driver yourself.
- **Never downloads benchmark tools.** **Download** opens the tool's official page in your browser.
- **Never runs your driver installers.** The driver folder only reads each installer's version and signature (with 7-Zip, if you have it, to look inside).
- **Never changes a Windows or game setting.** Fix tips are only suggestions. It asks Windows to keep the PC awake during a test, and that ends with the test.
- **Never adds anything to a game you watch, or reads its memory.** Frames and kernel events come from Windows' own event tracing.

### 🔑 Why it runs as admin

PresentMon needs admin rights to record frame times, and so does deep tracing, so the installed app always opens as admin and Windows asks (UAC) each time. As admin, DriverDuel also reads the Event Log for driver resets and crashes, and how much of the GPU and CPU other programs use, to warn about anything that interfered and to explain stutters. It refuses to start if it's launched with remote-debugging switches, so nothing can attach to it and borrow those rights.

The installer also registers a `driverduel://` link for your Windows account, so clicking one of DriverDuel's notifications opens it, through the same admin prompt. The link can only open DriverDuel on its Run test or Stutter Detection page, and uninstalling removes it.

### 🌐 What DriverDuel connects to

| Service | Why | When |
|---|---|---|
| GitHub | Checking for and downloading updates | At start and every 6 hours |
| Benchmark websites | Opened **in your browser**, only when you click **Download** | When you ask |

There's **no DriverDuel server**, no analytics and no tracking.

### 💾 What stays on your PC

Your results live in `%APPDATA%\DriverDuel\results.db`, and are kept when you update or uninstall. Everything below stays in that file and is never sent anywhere:

- **Tests:** every run's raw numbers and each test's log, which is why new score weights re-rank every driver straight away.
- **Watched games:** the game's name and `.exe` name, when and how long you played, your driver and graphics card, and the time of every frame. **Delete** on **Stutter Detection** removes a watch.
- **Clues for stutters**, for both: the names of programs whose window came to the front, that used the GPU, or that were the busiest each second (never window titles), and Windows Update, Defender, driver and hardware reports from Windows' Event Log.
- **Deep tracing:** only its verdict on each slow frame, which can name a driver file or a program, and a few counts. The trace itself isn't saved.
- **Driver folder:** the folder you chose, and the path, version and signature of each `.exe` in it and its subfolders.

Heaven gets a fresh settings file in DriverDuel's own folder each run. Heaven and Superposition still write their own small log files into their own folders.

### 🔄 Automatic updates

DriverDuel checks GitHub for a new version at start and every 6 hours, but never during a test or while you watch a game, and downloads it quietly. It installs silently when you close DriverDuel, with no installer window, and doesn't reopen by itself. **Restart to update** in **Settings → Updates** installs it straight away, and you can turn off installing on close there. Afterwards a **What's new** card at the top of the leaderboard lists what changed.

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

Something is capping your frame rate, such as V-Sync or a frame limiter. DriverDuel flags those runs as **Capped** and leaves them out of the score. Turn the cap off while testing.
</details>

<details>
<summary><b>How long does a test take?</b></summary>

Both FurMark benchmarks take about 9 minutes with 3 runs each, or about 6 on **Quick**. Heaven and Superposition run their own fixed length (about 4½ and 3 minutes a run), with 3 counted runs each. FurMark and Heaven finish sooner when their first 2 runs match, and any benchmark takes longer if its runs vary. The stability test adds 2 × 10, 30 or 60 minutes. The Run test page shows the time needed, then the time left.
</details>

<details>
<summary><b>Can I use my PC while it tests?</b></summary>

Best not. Full-screen benchmarks lose the screen when another window is active, and other programs change the results. DriverDuel warns you when something interfered, and stops the test if FPS becomes capped part-way through.
</details>

<details>
<summary><b>Why do so many stutters say Unknown, or Nothing outside the game found?</b></summary>

Because many stutters come from the game itself, so there's no other program or driver to point at. **Nothing outside the game found** means deep tracing had everything around that stutter and saw nothing else that explains it, so it's most likely the game. It can't see work on the graphics card, or the game waiting for another program, so that's still not proof. **Unknown** means DriverDuel can't tell, and the list says why. It would rather say so than guess.
</details>

<details>
<summary><b>Does watching a game change it or slow it down?</b></summary>

DriverDuel adds nothing to the game, never reads its memory, shows nothing over it and changes no settings. It does work in the background while you play: recording frames, reading the graphics card and tracing Windows' events. The effect on scores was only measured in benchmarks, with the lighter set of deep tracing they use: FurMark and Heaven showed no difference, and Superposition wasn't compared. Watching a game uses a fuller set, and its effect in real games hasn't been measured.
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
