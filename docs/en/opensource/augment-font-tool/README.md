---
title: AugmentFont-Tool User Guide
tags:
  - opensource
  - java
  - font
writer: cdpyx
createTime: 2026/12/08 00:00:00
permalink: /en/opensource/augment-font-tool/
---

# AugmentFont-Tool User Guide

**AugmentFont-Tool** is a small command-line toolkit for building and maintaining **bitmap font atlases** — one PNG sheet plus one JSON descriptor, with every glyph stored as a **tightly-cropped cell**.

It was built to maintain the GUI bitmap font of a Java application (32px em, white ink on a transparent background), but it works for any project using the same atlas layout.

- Repository: [Sparkpixel-MC/AugmentFont-Tool](https://github.com/Sparkpixel-MC/AugmentFont-Tool)
- Current version: 1.1.0
- License: MIT

:::tip
Why a bitmap font atlas? Compared with rendering system fonts at runtime, a pre-baked glyph sheet offers **faster rendering, consistent appearance across platforms, and no dependence on the fonts installed on the user's machine** — ideal for game GUIs and embedded interfaces.
:::

## How It Works

### Atlas Format

An atlas consists of two parts: a horizontally laid-out PNG glyph sheet and a JSON descriptor recording where each glyph lives:

```json
{
  "size": 32,
  "width": 512,
  "height": 8384,
  "characters": {
    "A": { "x": 0, "y": 0, "width": 21, "height": 23,
           "originX": 1, "originY": 19, "advance": 12 }
  }
}
```

Conventions:

- every cell is a **tight ink crop** with 1px padding on all sides;
- `originX` / `originY` are applied by the renderer as `draw = pen - origin`, so with 1px padding `originX = 1` and `originY` is the baseline row inside the cell;
- `advance` is the rounded `TextLayout` advance of the glyph;
- glyphs are rasterized in **white** — tint at render time.

### Processing Pipeline

The tool provides two core commands: `regenerate` rebuilds the entire atlas from scratch, while `augment` appends missing glyphs to an existing atlas. The overall pipeline looks like this:

```mermaid
flowchart TB
    IN["Inputs<br/>font file (TTF/OTF)<br/>source directories · existing atlas<br/>charset file"]

    subgraph REGEN["regenerate · full rebuild"]
        direction TB
        R1["Collect charset<br/>ASCII + fullwidth punctuation + old atlas<br/>+ scanned sources + charset file"] --> R2{"Can the font<br/>display the character?"}
        R2 -->|yes| R3["Rasterize with Java2D<br/>white ink · antialiased"]
        R2 -->|no| R4["Copy glyph verbatim<br/>from the old atlas"]
        R3 --> R5["Tight crop with 1px padding<br/>compute advance / originX / originY"]
        R4 --> R6["Pack rows · render PNG<br/>write atlas.json"]
        R5 --> R6
        R6 --> CHECK["Sanity check<br/>A, space and ▯ must exist"]
    end

    subgraph AUG["augment · append missing glyphs"]
        direction TB
        A1["Scan sources for characters<br/>non-ASCII by default"] --> A2["Compare with the atlas<br/>find missing glyphs"]
        A2 --> A3["Pick a font<br/>--font or auto-detected system CJK sans"]
        A3 --> A4["Rasterize and append new rows below the sheet<br/>extend PNG in place · update JSON"]
    end

    IN --> R1
    CHECK -->|day-to-day afterwards| A1
```

One thoughtful `regenerate` behavior: characters the font **cannot display** (arrows, geometric shapes, ...) are copied **verbatim from the previous atlas**, so hand-made or exotic glyphs survive a rebuild. Afterwards a sanity check ensures required glyphs such as `A`, the space and the replacement glyph `▯` are present.

## Highlights

- **Two maintenance modes**: `regenerate` for font swaps or large-scale changes; `augment` for day-to-day iteration, adding glyphs only for new characters
- **Rich charset sources**: printable ASCII, fullwidth punctuation (U+FF01–U+FF5E), the previous atlas charset, characters scanned from sources, the bundled 3500 common Chinese characters, plus custom charsets via `--charset-file`
- **Smart font fallback**: when no font is given, `augment` tries common CJK sans families in order (HarmonyOS Sans SC, MiSans, Noto Sans SC, Microsoft YaHei, ...) and picks the first one that covers all missing characters
- **Stable and versionable**: the JSON is written with stable pretty formatting and the PNG grows only as needed — both commit cleanly to Git
- **Automated CI releases**: GitHub Actions builds the fat JAR on every push and publishes a Release tagged `v<version>` from `main`/`master`

## Requirements & Installation

### Option 1: Download the Prebuilt JAR (Recommended)

Grab `augmentfont-tool-<version>-all.jar` from the [Releases page](https://github.com/Sparkpixel-MC/AugmentFont-Tool/releases) — a self-contained fat JAR with no extra dependencies. All you need locally is a **JDK 17+**:

```bash
java -jar augmentfont-tool-1.1.0-all.jar --help
```

### Option 2: Build from Source

Requires JDK 17+ (JDK 25 recommended) and the bundled Gradle wrapper — no standalone Gradle installation needed:

```bash
git clone https://github.com/Sparkpixel-MC/AugmentFont-Tool.git
cd AugmentFont-Tool
./gradlew build        # on Windows use gradlew.bat build
```

The artifact lands in `build/libs/augmentfont-tool-<version>-all.jar`.

## Quick Start

The typical workflow has two steps: a one-time full rebuild, then day-to-day augmentation.

```bash
# 1. one-time full rebuild with the project font
java -jar augmentfont-tool-all.jar regenerate atlas.json atlas.png HarmonyOS_Sans_SC_Bold.ttf -w 1024 src/

# 2. after new UI text lands, append whatever is missing
java -jar augmentfont-tool-all.jar augment atlas.json atlas.png -f HarmonyOS_Sans_SC_Bold.ttf src/
```

- Step 1 produces a brand-new atlas covering every known character;
- Step 2 only touches characters that appear in the sources but are missing from the atlas, and exits cleanly (`nothing to do`) when there is nothing to add.

:::warning
Rasterization uses the **Java2D stack of the running JVM**, so glyph shapes and antialiasing can differ slightly between platforms. **Rebuild on one machine and commit the result** rather than mixing machines, or the atlas style may become inconsistent.
:::

## Command Reference

### `regenerate` — rebuild the whole atlas

```text
augmentfont-tool regenerate [OPTIONS] ATLAS_JSON ATLAS_PNG FONT_FILE [SOURCE_DIR]...
```

Rasters a brand-new sheet from the given TTF/OTF, covering: printable ASCII and fullwidth punctuation, every character already present in the previous atlas, every character found in the scanned source directories, the **bundled 3500 common Chinese characters** (override with `--charset-file`, disable with `--no-common-chars`), and `▯` as the replacement glyph.

| Option | Description |
| --- | --- |
| `-w, --sheet-width <px>` | Sheet width (default `1024`) |
| `-c, --charset-file <file>` | Extra charset file (default: bundled common-3500) |
| `--no-common-chars` | Skip the bundled / extra charset entirely |
| `-e, --ext <ext,...>` | File extensions to scan (default `java`) |

### `augment` — append missing glyphs

```text
augmentfont-tool augment [OPTIONS] ATLAS_JSON ATLAS_PNG [SOURCE_DIR]...
```

Scans the source directories for characters, picks glyphs that are **missing** from the atlas, rasterizes them with a matching CJK sans and appends them in new rows below the existing sheet. The PNG is extended in place and the JSON is rewritten. Exits cleanly when nothing is missing.

| Option | Description |
| --- | --- |
| `-f, --font <file>` | TTF/OTF of the atlas font (recommended). When omitted, a matching system CJK sans is auto-detected |
| `-e, --ext <ext,...>` | File extensions to scan (default `java`) |
| `--all-chars` | Collect all characters, not only non-ASCII ones |

### `list-fonts` — list usable fonts

```text
augmentfont-tool list-fonts [--all]
```

Lists installed font families that are candidates for CJK rasterization (`--all` lists everything). Useful to confirm which font `augment`'s auto-detection will pick.

## Best Practices

1. **Use one build machine**: glyph rendering depends on the JVM's platform implementation. Always run `regenerate` / `augment` on the same machine and commit the results to version control.
2. **Specify the font explicitly**: pass `-f` pointing at the atlas font file so new glyphs match the rest of the sheet (system-font fallback may differ in stroke weight).
3. **Scan the right file types**: if your UI strings live outside `.java` files, tell the tool with `-e` (e.g. `-e json,properties`).
4. **Feed private charsets via a file**: collect rare characters used by nicknames or custom texts into a text file (one per line or inline) and pass it with `--charset-file`.
5. **Let CI publish for you**: pushing to `main` triggers Actions to build and publish a Release — just download the latest fat JAR.

## FAQ

**Q: Some symbol glyphs changed after a rebuild?**
Those glyphs were re-rasterized by the current font. If they were hand-made or specific to the old font, check whether the new font can display them — undisplayable characters are copied from the old atlas automatically, while displayable ones follow the new font.

**Q: `augment` warns that the chosen font cannot cover all missing characters?**
The tool prints `WARNING: chosen font cannot cover all missing chars; partial coverage`. Run `list-fonts` to see what is installed, then pass `-f` with a font of broader coverage (e.g. HarmonyOS Sans SC / Noto Sans SC), or install such a font and retry.

**Q: What does `WARN: skipping ...` during the scan mean?**
The scanner only reads UTF-8 text files; files that are not valid UTF-8 are skipped with a warning, and scanning of the remaining files continues.

**Q: How do I check the tool version?**
Run `java -jar augmentfont-tool-<version>-all.jar --version`; JARs built by CI automatically carry the version from `build.gradle`.

## Contributing

Feel free to open an [Issue](https://github.com/Sparkpixel-MC/AugmentFont-Tool/issues) (please include your atlas files, command line, font, and reproduction steps) or submit a Pull Request.

- Repository: <https://github.com/Sparkpixel-MC/AugmentFont-Tool>
- Issue tracker: <https://github.com/Sparkpixel-MC/AugmentFont-Tool/issues>
- Downloads: <https://github.com/Sparkpixel-MC/AugmentFont-Tool/releases>
