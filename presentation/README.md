# Presentation, Nov 25, 2026

The slide deck goes in this folder. `curb_presentation.pptx` is the first pass (Nov 22), built from the story doc and the figures below. Edit it, don't start over. `build_deck.js` rebuilds it from the figures (`NODE_PATH=<dir with pptxgenjs> node presentation/build_deck.js`), but rebuilding overwrites edits made in PowerPoint.

Figures for the slides are in [../figures](../figures), one PNG per slide topic:

| File | Slide |
|---|---|
| study_area.png | Title, and the video slide (sampled faces and the 9 events) |
| pipeline.png | Method |
| supply.png | Curb supply |
| demand.png | Delivery demand |
| shortage.png | Modelled loading shortage |
| test.png | The test: double parking vs commercial activity and vs the shortage |
| examples.png | Blurred example frames |
| unsampled.png | What the sample didn't count: one unsampled block on De Maisonneuve (slide 8b) |
| website.png | The website (slide 12) |

Rebuild them with `python analysis/figures.py` and `python pipeline/blur_examples.py`.
Never add unblurred frames or video here.
