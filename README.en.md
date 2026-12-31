<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/cover-dark.png">
    <img src="docs/cover-light.png" alt="Limites das IAs. How much is left on Claude, Codex and Antigravity.">
  </picture>
</p>

A small panel on the edge of the Windows screen that shows how much is left on Claude, Codex and Antigravity. It is for people who work with these tools every day and want to know whether one more task fits before the limit runs out.

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0f7b6c?style=flat-square" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Windows%2011-141416?style=flat-square" alt="Windows 11">
  <a href="https://github.com/maauricioozy/limites-das-ias/releases/latest"><img src="https://img.shields.io/github/v/release/maauricioozy/limites-das-ias?style=flat-square&label=version&color=0f7b6c" alt="Latest version"></a>
  <a href="https://github.com/maauricioozy/limites-das-ias/actions/workflows/testes.yml"><img src="https://img.shields.io/github/actions/workflow/status/maauricioozy/limites-das-ias/testes.yml?branch=main&style=flat-square&label=tests&color=0f7b6c" alt="Test status"></a>
</p>

**[Download](https://github.com/maauricioozy/limites-das-ias/releases/latest/download/limites-das-ias.zip)** · **[Install](#install)** · **[How to use](#how-to-use)** · **[Português](README.md)**

<p align="center">
  <img src="docs/demo.gif" alt="The menu opens in Nature. The pointer opens Movies &amp; TV, previews Lumina and Warp, then selects Warp.">
</p>

Based on [Codenotch](https://github.com/vinzdg/codenotch), by Vinz, for the Mac, and on [codenotch-windows](https://github.com/Im-Midi/codenotch-windows), by Im-Midi. See the [credits](#license-and-credits).

> [!NOTE]
> The name means "AI limits" in Portuguese. The app and the installer speak Portuguese and English, and follow the language of your Windows. The pictures on this page show the Portuguese version.

## What it does

### Shows what is left without opening anything

The big number is how much is **left**. Next to the symbol you see the time until it renews. Point at it and the card tells the rest: the 5-hour window, the renewal date and, if you want, which Claude Code conversations need you.

![Windows screen with the pill on the right edge. The pointer is on Claude, at 72%, and the card beside it shows the weekly limit, the 5-hour window and three running conversations.](docs/telas/cartao.png)

### Comes with 63 looks

In each one the picture follows the number: the water in Tide goes down, the ring in Vinyl gets shorter, the rocket sits closer to its pad. All of them react to the mouse, except Moonlight, which only grows a little.

The last 37 move even when your mouse is still. Try the five new looks. In Web, a strand of silk follows the pointer. In Night Watch, bats scatter over the city. Hover over Forge to spin up the reactors, Trident to lift the pearl, or Arcane to open a portal.

Motion pauses while a game or video fills the screen and respects your Windows animation settings.

![All 63 looks with Portuguese labels. The last row includes Web, Night Watch, Forge, Trident and Arcane.](docs/telas/galeria.webp)

### Warns you before it runs out

When 20% or less is left, in the week or in the 5-hour window, the tool gets a warning sign. When there is no number, the panel says why and what to do: sign in, install the program or just wait.

![On the left, Claude at 12% with the "Running low" warning. On the right, Claude asks you to sign in, Codex is paused and Antigravity is offline.](docs/telas/avisos.png)

### Preview before choosing

Right-click the pill. The menu opens to the category of your current look. Click another category, such as **Anime**, **Games**, **Movies & TV** or **Superheroes**, to see its thumbnails. A dot marks the category containing your saved look.

Hover over a thumbnail to preview it with your numbers. Move away to return to the look marked with a check. **Click a thumbnail to save it.** Choose **View all** to browse all 63 looks at once. Click **Categories** to go back.

Use the slider below the thumbnails to change the size. Drag the pill to any edge of any monitor to move it.

<p align="center">
  <img src="docs/telas/menu.png" width="420" alt="Lumina preview in Movies &amp; TV. The dot by Superheroes marks the category of the saved look.">
</p>

### Also sits by the clock

The icon shows the numbers, the bars or just the symbol. You can hide the pill and keep only the icon.

![The three drawings of the icon on the taskbar: numbers, bars and symbol.](docs/telas/bandeja.png)

### Keeps the settings in one window

Choose which tools show up, which Antigravity limit becomes the number on the pill, the language (Portuguese or English) and whether the panel opens with Windows.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/telas/ajustes-escuro.png">
    <img src="docs/telas/ajustes-claro.png" width="584" alt="Settings window on the Panel tab, with the three tools turned on and the Antigravity options.">
  </picture>
</p>

## Install

You need 64-bit Windows 11. The panel asks the official programs for the numbers, so install the one for each tool you use, open it once and sign in:

| To see what is left on | Install |
|---|---|
| Claude | [Claude Code](https://code.claude.com/docs/en/setup), which comes with the paid Claude plans. If you only have the Claude app on your computer, you need to install this too |
| Codex | [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) |
| Antigravity | [Antigravity CLI](https://antigravity.google/docs), the `agy` program |

Then install the panel. No administrator password is needed.

1. Download [limites-das-ias.zip](https://github.com/maauricioozy/limites-das-ias/releases/latest/download/limites-das-ias.zip).
2. Right-click the file, open **Properties**, check **Unblock** and click **OK**. Windows often blocks an installer that comes from the internet without a paid digital signature, and this step says that you trust the file.
3. Right-click it again, choose **Extract All** and open the folder that appears.
4. Double-click **Instalar** (install).
5. The black window shows what it is about to do and asks whether it can continue. Press **Enter**.
6. At the end, answer whether the panel should open when Windows starts and whether to open it now.

That is it. The pill appears on the right edge of the screen, the icon stays by the clock and **Limites das IAs** is in the Start Menu. The first number takes a few seconds.

> [!TIP]
> Just want to look around? Open **Limites das IAs (demo)** in the Start Menu. It uses made-up numbers and reads no account.

> [!NOTE]
> The panel is written in Python. If Python is missing, the installer tells you and asks whether it may install it with winget, the Microsoft program installer. Without your yes, it only shows where to download it.

### Update and uninstall

- **Update:** download the new version and repeat the steps. The open panel closes by itself and your choices stay.
- **Uninstall:** in **Settings > Apps > Installed apps**, look for **Limites das IAs** and click **Uninstall**. The **Desinstalar** (uninstall) file in the folder you downloaded does the same. It asks before deleting your choices.

### What changes on your computer

Everything stays in your Windows user. `%APPDATA%` and `%LOCALAPPDATA%` are folders of that user: paste the path into File Explorer to open it.

| Where | What goes in | When you uninstall |
|---|---|---|
| `%LOCALAPPDATA%\Programs\limites-das-ias` | The program, about 1.4 MB | Removed |
| `%LOCALAPPDATA%\limites-das-ias` | Temporary files of WebView2, the Microsoft part that draws the window | Removed |
| `%APPDATA%\limites-das-ias` | Your choices, the last reading and an error log | Removed, if you want |
| Start Menu | Two shortcuts, one for the panel and one for the demo | Removed |
| Windows registry | The name in Installed apps and, if you want, opening with Windows | Removed |
| `settings.json` of Claude Code | Only if you turn on **Instant notices from Claude Code**: the hooks, which are the commands that notify the panel, and a copy of the file made first | The hooks are removed and the copy stays |
| Python 3.13 and WebView2 | Only if they are missing and you say yes | They stay |

> [!IMPORTANT]
> Always use the uninstaller. If you delete the folder by hand with the notices turned on, Claude Code keeps calling a program that no longer exists.

## How to use

| You want to | Do this |
|---|---|
| See the details | Point at the tool |
| Open the usage page on the website | Click the tool |
| Change the look or the size | Right-click the pill |
| Move it | Drag the pill to another edge |
| Refresh now | Click the icon by the clock and choose **Refresh now** |
| Hide the pill | **Settings > Panel > Show the panel on the screen edge** |
| See running conversations | **Settings > Panel > Show running conversations** |
| Change the icon drawing | **Settings > Icon** |
| Quit | Click the icon by the clock and choose **Quit** |

The panel asks for the numbers when it opens and then usually every 5 or 10 minutes. The number on the pill is the weekly limit. If a Claude model has a week of its own, the pill shows the one closest to running out.

## Privacy

- **The panel does not read your password or your session.** It asks Claude Code, Codex and Antigravity, which already have your account, and makes no connection of its own. Those programs talk to their own services, as in any other use.
- **Claude:** the request is `get_usage`, made to `claude -p`. It brings only the limits, the same ones as the `/usage` command. If your Claude Code does not know this request, the panel uses the full `/usage` report. In the measurements, neither used anything from the limit.
- **Codex:** the request is `account/rateLimits/read`, made to `codex app-server`. If the program does not answer, the panel uses the last limit Codex itself noted in `.codex\sessions`.
- **Antigravity:** the request is `agy usage --json`.
- **Conversations:** only if you turn this on. The panel reads the end of the conversation files that Claude Code keeps on the computer, to know the folder name and whether it needs you. None of it is saved or sent.
- **What is saved:** your choices, the last percentages and times, and an error log. To keep the credits of each Codex account apart, the panel saves a cryptographic digest, a code that does not reveal which account it is.
- **WebView2:** the Microsoft part that draws the window usually looks for updates on its own. The panel opens it with no access to any internet address. In 7 minutes of measurement, no process of the panel opened a connection.

Nothing goes to the author. There is no account, no ads and no usage tracking.

## Limits

- This is not an official product of Anthropic, OpenAI or Google.
- The panel depends on each company's programs. Tested with Claude Code 2.1.357, Codex 0.177.1 and Antigravity CLI 1.6.1. The limits request of Claude Code is still experimental, and a change may leave the panel without a number until a fix comes out.
- Without internet, Claude Code repeats the last number it saved. The panel checks when that number was counted and stops showing it after 15 minutes. If Claude Code does not give that time, the panel has no way to notice.
- The pill stays on top of everything, including a full-screen video. When it gets in the way, hide it in the settings.
- The looks that never stop moving use more processor. We measured 0.6% to 1.7% of a Ryzen 5 7600X in Orbit, Storm and Dragon, with other programs working. On a simpler computer the share is larger. Tide, which only reacts to the mouse, stayed close to zero. On a laptop running on battery, prefer a look like that one.
- Not tested on Windows 10 or on computers with an ARM processor. The installer only accepts 64-bit Python for Intel and AMD.
- The installer was tested from the command line, with the file marked as coming from the internet. The double-click in File Explorer and a real installation of Python and WebView2 by winget were not tested.
- For the instant notices from Claude Code, the start of the conversation, the sent message and the end were tested in a real conversation. The notice that it needs you was only tested in a simulation.

## Common questions

<details>
<summary><b>Does asking for the numbers use up my limit?</b></summary>

No. These are the same numbers you see when you type `/usage` in Claude Code. In the measurements, the request used no tokens, the unit in which usage is counted.

</details>

<details>
<summary><b>I only use the Claude app. Does it work?</b></summary>

It works after you install Claude Code, which comes with the same paid plan. Open it once, sign in and close it. From then on the panel asks by itself, with the window hidden.

</details>

<details>
<summary><b>The number is different from the one on the website. Why?</b></summary>

The website usually shows how much you **used**, and the panel shows how much is **left**: 28% used is 72% left. The reading may also be a few minutes old. Choose **Refresh now** and check the **Last reading** time on the card.

</details>

<details>
<summary><b>Why is there no .exe file?</b></summary>

Smart App Control in Windows 11 often blocks programs without a paid digital signature. The panel opens with `pythonw.exe`, which comes with Python and is already signed by the Python Software Foundation.

</details>

<details>
<summary><b>The panel stopped opening after I changed my Python. What now?</b></summary>

Open **Instalar** again. It finds Python, repairs the link and keeps your choices.

</details>

<details>
<summary><b>I already use Codenotch. Can I keep both?</b></summary>

Yes. The name, the data folder and the hooks are different. If you are on a Mac, go straight to [Codenotch](https://github.com/vinzdg/codenotch).

</details>

## For developers

The panel is plain Python with WebView2, called directly through `ctypes`. There are no packages to install and no build step. File names, comments and tests are in Portuguese.

```text
limites.pyw       opens the panel
limites/          the program
  app.py          windows, icon by the clock and the link between the parts
  providers.py    asks the three programs for the numbers
  ui/             the two pages, the 63 looks and the texts
instalador/       install and uninstall
testes/           tests of the program, the screens and the installer
ferramentas/      photos, GIF and icon
```

```powershell
pythonw limites.pyw --demo               # made-up numbers
python limites.pyw --help                # all options
python -m unittest discover -s testes    # the program
node --test testes/interface.mjs         # the screens, in headless Edge (Node.js 22 or newer)
```

The `LIMITES_DADOS` environment variable changes the data folder. The installer test only runs with `LIMITES_TESTE_INSTALADOR=1`, because it writes to the registry of your user and cleans up at the end.

Want to improve something? Start with [CONTRIBUTING.md](.github/CONTRIBUTING.md). Found a security problem? See [SECURITY.md](.github/SECURITY.md).

## License and credits

The code is under the [MIT](LICENSE) license: you may use, change and distribute it, as long as you keep the copyright notices.

This project is derived from two others, also under the MIT license:

- **[Codenotch](https://github.com/vinzdg/codenotch)**, by Vinz: the idea and the original panel, for the Mac.
- **[codenotch-windows](https://github.com/Im-Midi/codenotch-windows)**, by Im-Midi and contributors: the Windows version.

The Codenotch name and design belong to Vinz. That is why Limites das IAs has its own name and icon, and nothing here speaks for the two projects.

Claude, Codex and Antigravity are trademarks of Anthropic, OpenAI and Google. This project is not affiliated with those companies. The symbols come from [Lobe Icons](https://github.com/lobehub/lobe-icons), and the full licenses are in [LICENCAS-DE-TERCEIROS.md](docs/LICENCAS-DE-TERCEIROS.md).

Made by Maurício Ribeiro.

<!-- outros-projetos -->
## Other projects

All free and open source. The apps speak Portuguese.

<table>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/caneta-de-tela"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/caneta-de-tela/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/caneta-de-tela/main/docs/cover-light.png" alt="Caneta de tela: Draw, explain and copy anything on your screen."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/voz-local"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/voz-local/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/voz-local/main/docs/cover-light.png" alt="Voz Local: Speak. The text shows up where your cursor is."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/pagina-inteira"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/pagina-inteira/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/pagina-inteira/main/docs/cover-light.png" alt="Página Inteira: The whole page in one single image."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/dublador-ao-vivo"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/dublador-ao-vivo/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/dublador-ao-vivo/main/docs/cover-light.png" alt="Dublador ao Vivo: The video speaks English. You hear Portuguese."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/vigia-de-sites"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/vigia-de-sites/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/vigia-de-sites/main/docs/cover-light.png" alt="Vigia de Sites: Site down? You find out before your customers."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/kanban-atividades"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/kanban-atividades/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/kanban-atividades/main/docs/cover-light.png" alt="Kanban de atividades: Everything you need to do, on one single board."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/invictus-prospect-template"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/invictus-prospect-template/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/invictus-prospect-template/main/docs/cover-light.png" alt="Prospecção B2B (Invictus): A list of local businesses, ready to call."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/negativacao-ia"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/negativacao-ia/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/negativacao-ia/main/docs/cover-light.png" alt="Negativação IA: Wasteful search terms leave your ads with your ok."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/agent-skills-ptbr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/agent-skills-ptbr/main/docs/cover-dark.png"><img src="https://raw.githubusercontent.com/maauricioozy/agent-skills-ptbr/main/docs/cover-light.png" alt="Skills em português: Ready-made methods that help your agent work better."></picture></a></td>
</tr>
</table>
<!-- fim-outros-projetos -->
