# Presentation, Nov 25, 2026 (10 to 15 minutes)

`curb_presentation.pptx` is the deck: 13 slides plus 3 backup slides for questions, with speaker notes on every slide. Fonts are Franklin Gothic Demi and Book, which ship with Office on Mac and Windows.

| # | Slide | Figure |
|---|---|---|
| 1 | Title | img/study_area.png |
| 2 | The answer first: double parking follows commercial activity | none |
| 3 | Method | img/pipeline.png |
| 4 | The model: 116 faces short | img/shortage.png |
| 5 | Video: 28,000 frames to 9 events | none |
| 6 | Nine is a floor | ../figures/unsampled.png |
| 7 | The test, chart | img/test.png |
| 8 | The test, regression table: demand yes, supply not detected | none |
| 9 | Why the shortage misses, block by block | none |
| 10 | How sure we are | none |
| 11 | Policy scenarios | none |
| 12 | The website | ../figures/website.png |
| 13 | Conclusion and next steps | none |
| Backup | Supply map, demand map, example frames | img/supply.png, img/demand.png, ../figures/examples.png |

`img/` holds the figures from `../figures` with their headline cropped off, since each slide title states the finding. Rebuild the figures with `python analysis/figures.py` and `python pipeline/blur_examples.py`.

`build_deck.js` rebuilds the deck (`NODE_PATH=<dir with pptxgenjs> node presentation/build_deck.js`), but rebuilding overwrites edits made in PowerPoint. After the first edits in PowerPoint, treat the .pptx as the source.

Never add unblurred frames or video here.
