---
title: "Automating Boring Tasks in the AI Era"
subtitle: "Ten years of PDF exports for my father, automated in 30 minutes"
author: "Kulcsar Rudolf"
date: "2027-01-02"
description: "For ten years I exported PDF sheets from my father's AutoCAD drawings by hand. One afternoon I automated it with CADCraft and AI. Some thoughts on how AI changes what is worth automating."
keywords:
  [
    "automation",
    "ai",
    "home-cooked software",
    "autocad",
    "dwg",
    "pdf",
    "cadcraft",
    "python",
    "side project",
    "dogfooding",
  ]
private: false
---

My father is a civil engineer.
Every few weeks he sends me a DWG file and asks me to export the sheets as PDFs.
I have done this for about ten years.
It takes me one or two hours a month, so in total about 120-150 hours.

It is a boring job, but I do it happily.
It would take him much longer, and for me it is a small effort.

The job is slow because of how the drawings are made.
All the sheets sit next to each other in one big drawing, and each has its own frame and scale.
Most of them are not A3 or A1 but long strips, like 1350 x 594 mm.
So for many sheets I first had to create a custom paper size, which takes about a minute.
My version of AutoCAD TrueView can't export many sheets at once, so I did it one by one.

I always wanted to automate it, and I never did.
Every month it was "just one more hour".
And if you check the famous [xkcd chart](https://xkcd.com/1205/), I was probably right.
For a task you do once a month, you don't have much time to spend on automating it.
There is also [xkcd 1319](https://xkcd.com/1319/), where the script becomes a bigger project than the task it should replace.

## The day I automated it

Then one week my father sent a drawing with more than 60 sheets.
That is more than an hour of clicking.
I also didn't have my Windows laptop with me, and all my custom paper sizes were saved on it.
On a Mac there are not many ways to even open a DWG file.

So I looked for something I could control from code, and I found [CADCraft](https://github.com/storytold/cadcraft).
It is a free, open-source CAD app, and it has a command-line tool that can open a drawing and export PDFs.
With AI writing most of the code, I had a working tool in about 30 minutes.

The tool is called [dwg-sheets](https://github.com/kulcsarrudolf/dwg-sheets), and it is around 3,000 lines of Python.
It does the whole export without any clicking.
It finds each sheet by its title text, like `PL. NR. A07`, and takes the rectangle around it as the frame.
It reads the scale from the text inside the frame, like `SCARA 1:200`.
From the frame and the scale it calculates the page size, so a 270 m wide sheet at 1:200 becomes a 1350 mm wide PDF.
I don't have to create any custom paper sizes.
It also has a web page, so my father can upload a drawing and download the PDFs himself.

## What it does

The web page shows the sheets as previews, or as a list with the scale and the paper size.
I can download them one by one, pick a few, or get all of them in one ZIP.

Each file is named by the number and the title of the sheet, like `A03-plan-parter.pdf`.
Each PDF has only its own sheet inside, so the files are small.

The worst bug in a tool like this is a missing sheet that nobody notices.
So a sheet without a readable number is still exported, as `sheet-01`, `sheet-02` and so on, if its frame and scale give a standard paper size.
Boxes that have a scale but don't look like a sheet are listed, so I can check them.
If no sheet is found at all, the tool exports every large frame and estimates the scale.
The page lists these scales too, because they have to be checked before printing.

When something is read wrong, I can change the settings and export again from the same upload.

The tool itself needs very little AI.
Fixed rules do most of the work, and a model is asked only when they miss something.
This is optional, and the default model is [Jev](https://docs.typesafe.ai/), which only picks from answers that the tool prepares.
It costs well under a cent per drawing.

## Software for one family

The tool covers mostly my father's projects.
It also knows how some other offices mark their sheets, and the title text, the scale, the units and the margins can be changed on the web page.
But there are probably still cases it doesn't cover, because every office draws in its own way.

I don't see that as a problem.
Robin Sloan wrote that [an app can be a home-cooked meal](https://www.robinsloan.com/notes/home-cooked-app/).
He built a small messaging app only for his family, and it was exactly what they needed.
Maggie Appleton made a similar point in her talk on [home-cooked software](https://maggieappleton.com/home-cooked-software): AI lets more people build small tools for their own families and communities.
No CAD company will build a feature for my father's odd paper sizes.
But I could build it in one afternoon.

## What AI changed

In 2023 Simon Willison wrote that [AI makes him more ambitious with his projects](https://simonwillison.net/2023/Mar/27/ai-enhanced-development/), because ideas that took days now take an hour.
The xkcd chart is still correct, but the cost of automating dropped a lot.
Ten years ago I would have spent a weekend reading about the DWG format.
This time the hard part was only to explain what I wanted, and after ten years I knew that very well.

So I now think about automation a bit differently.
I look again at tasks I once decided were not worth it, because my old time estimates are wrong now.
I count all the times I will do a task in the coming years.
I also pay attention to blockers.
The saved time never made me start this project, but a missing laptop did.
If a task depends on one specific computer or one specific person, that is a good reason to automate it.
And if the tool helps someone else too, it is worth even more.
My favourite part of this project is that my father doesn't have to wait for me.

When I am not sure how to automate something, I like Dan Slimmon's idea of a [do-nothing script](https://blog.danslimmon.com/2019/07/15/do-nothing-scripting-the-key-to-gradual-automation/).
It is a script that only tells you the next manual step, and you replace the steps with code one by one.
With AI, going from that script to the real thing can take one afternoon.

But xkcd 1319 is still true.
A tool that is cheap to build still needs care later.
If a task is rare, changes every time, or needs real judgement, I still do it by hand.

## Pet projects with impact

This tool is also an example of dogfooding: I built it for my own problem, and I use it every month.
I like working this way.
When you use your own tools, you notice what is missing.
Paul Graham wrote about this in [How to Get Startup Ideas](https://paulgraham.com/startupideas.html).
Many big ideas started as side projects that looked like toys, built by people who needed them.
A tool for one family's drawings will probably stay small, but it could also become useful for other engineers.

To be honest, most of my pet projects were abandoned.
I started them, learned something, and moved on.
But in the last few years this has changed.
With more experience, and now with AI, more of my pet projects are used by real people, like this one.

So now I try to measure the impact.
How much time does it save, and who uses it?
I don't want to build things only to fill my free time.

There is a risk here too.
Armin Ronacher wrote about it in [Agent Psychosis: Are We Going Insane?](https://lucumr.pocoo.org/2026/1/18/agent-psychosis/).
When he started using Claude, he spent two months prompting it almost nonstop, barely slept, and built many tools he never used.
Coding with AI can become a habit that is hard to stop.
I don't want to sit at the computer at midnight, thinking "just one more prompt".
That is not healthy at all.
A good pet project should give me time back.
It should never take my sleep, my hobbies, or the time I spend with my family and friends away from the screen.

## What will I do with the time?

One or two hours a month is not much, but over the next ten years it is again more than a hundred hours.
I don't have a good answer yet.
More side projects would just mean more time at the screen.

## Screenshots

<PostGallery>
  <PostImage src="https://res.cloudinary.com/dialh0kqy/image/upload/q_auto/f_auto/v1798890227/1-dwg-sheets-model-space-square_j5hgeg.png" alt="A demo drawing with seven sheets side by side, and an enlarged title block showing where the tool reads the sheet number, the scale and the title" title="All the sheets in one drawing" />
  <PostImage src="https://res.cloudinary.com/dialh0kqy/image/upload/q_auto/f_auto/v1798890227/2-dwg-sheets-upload-square_u4c6tv.png" alt="The DWG Sheets upload page, with a drop area for a DWG or DXF file and the export settings next to it" title="The upload page" />
  <PostImage src="https://res.cloudinary.com/dialh0kqy/image/upload/q_auto/f_auto/v1798890227/3-dwg-sheets-grid-square_h8rylq.png" alt="Seven exported sheets shown as a grid of previews, each with its title, scale, paper size and a PDF button" title="The exported sheets as previews" />
  <PostImage src="https://res.cloudinary.com/dialh0kqy/image/upload/q_auto/f_auto/v1798890227/4-dwg-sheets-list-square_azebne.png" alt="The same seven sheets as a list with columns for scale, paper and page size" title="The same sheets as a list" />
  <PostImage src="https://res.cloudinary.com/dialh0kqy/image/upload/q_auto/f_auto/v1798890227/5-dwg-sheets-settings-square_zoosdn.png" alt="The settings form with the title pattern, scale pattern, units and margins, and an Export again button" title="The settings a drawing was read with" />
</PostGallery>
