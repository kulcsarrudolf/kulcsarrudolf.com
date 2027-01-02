---
title: "DWG Sheets"
subtitle: "Export every sheet of a DWG drawing to its own PDF, at true scale."
description: "A command-line tool and web app that finds every sheet drawn in the model space of a DWG or DXF file and exports each one to its own PDF, at true scale."
keywords:
  - dwg-sheets
  - dwg to pdf
  - dxf to pdf
  - export autocad sheets
  - model space sheets
  - plot to scale
  - cadcraft
date: "2026-10-23"
updated: "2027-01-02"
order: 52
lang: "en"
github: "https://github.com/kulcsarrudolf/dwg-sheets"
tech:
  - Python
  - FastAPI
  - htmx
relatedPosts:
  - automating-boring-tasks-in-the-ai-era
schemaType: "SoftwareSourceCode"
featured: false
private: false
---

Many drawings keep all their sheets side by side in model space, each with its own frame and scale.
Printing them usually means framing each sheet by hand, picking a paper size and a scale, and plotting.
DWG Sheets exports them all at once, from the command line or from a web page.
It runs on [CADCraft](https://github.com/storytold/cadcraft), a free, open-source CAD app, so it doesn't need AutoCAD.

I built it for my father, a civil engineer, after about ten years of exporting his sheets by hand.

## Features

- Finds each sheet by its title block text, such as `PL. NR. A07`, and reads the scale from inside the frame
- Sizes each page from the frame and the scale, so a 270 m wide sheet at 1:200 becomes a 1350 mm wide PDF
- Names each file by the number and title of the sheet, such as `A03-plan-parter.pdf`
- Lists the sheets it skipped, so a missing one is noticed
- Shows the sheets as previews on the web page, to download one by one or as a ZIP, in English, Romanian and Hungarian
- Can also write PNG images, at 150 or 300 dpi
- Can ask an AI model for the title and scale patterns when the built-in ones miss sheets. This is optional and off by default

## Run it

The web app, from a clone of the repository:

```bash
docker compose up -d --build
```

The command-line tool, which needs `cadcraft-cli` from the [CADCraft releases](https://github.com/storytold/cadcraft/releases) on the `PATH`:

```bash
uv tool install git+https://github.com/kulcsarrudolf/dwg-sheets
dwg-sheets "Project.dwg"
```

CADCraft is in early development, so check the PDFs before sending them.

## Links

Source on [GitHub](https://github.com/kulcsarrudolf/dwg-sheets).
