// First-pass deck for the Nov 25 talk, built from the story doc and the figures in ../figures.
// Edit the .pptx directly from here on, or change this script and rebuild:
//   NODE_PATH=<dir with pptxgenjs> node presentation/build_deck.js
const path = require("path");
const pptxgen = require("pptxgenjs");

const FIG = path.join(__dirname, "..", "figures");
const OUT = path.join(__dirname, "curb_presentation.pptx");

// colours from the website: ink, curb red, blue, figure background
const INK = "1D1C1A", MUTED = "5B5850", RED = "B8432F", BLUE = "1C5CAB", PAPER = "FCFCFB", RULE = "D9D4C7";
const FONT = "Arial";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";   // 13.33 x 7.5 in
pres.title = "Where downtown Montréal runs out of curb for deliveries";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

pres.defineSlideMaster({
  title: "CONTENT", background: { color: PAPER },
  objects: [{ text: { text: "Curb Case Study · CIVE 540", options: { x: 0.6, y: 7.0, w: 6, h: 0.3, fontSize: 10, color: MUTED, fontFace: FONT } } }],
  slideNumber: { x: 12.3, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: MUTED, fontFace: FONT },
});
pres.defineSlideMaster({ title: "DARK", background: { color: INK } });

const T = (o) => ({ isTextBox: true, fontFace: FONT, margin: 0, ...o });

// kicker + title, same place on every content slide
function header(s, kicker, title) {
  s.addText(kicker.toUpperCase(), T({ x: 0.6, y: 0.35, w: 12, h: 0.3, fontSize: 12, bold: true, color: RED, charSpacing: 1 }));
  if (title) s.addText(title, T({ x: 0.6, y: 0.7, w: 12.1, h: 0.8, fontSize: 32, bold: true, color: INK }));
}

// a figure that carries its own headline: kicker only, figure large, one takeaway line under it
function figureSlide(kicker, file, takeaway, notes) {
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, kicker);
  const w = 12.1, h = w / (2400 / 1120);
  s.addImage({ path: path.join(FIG, file), x: 0.6, y: 0.75, w, h });
  s.addText(takeaway, T({ x: 0.6, y: 0.75 + h + 0.05, w: 12.1, h: 0.4, fontSize: 16, bold: true, color: INK }));
  s.addNotes(notes);
  return s;
}

// 1. Title
{
  const s = pres.addSlide({ masterName: "DARK" });
  s.addText("CURB CASE STUDY · CIVE 540", T({ x: 0.6, y: 0.8, w: 6, h: 0.3, fontSize: 12, bold: true, color: "E9A093", charSpacing: 1 }));
  s.addText("Where downtown Montréal runs out of curb for deliveries", T({ x: 0.6, y: 1.3, w: 5.4, h: 2.6, fontSize: 40, bold: true, color: "FFFFFF", valign: "top" }));
  s.addText("Curb supply from City data, delivery demand from businesses, and three mornings of video", T({ x: 0.6, y: 4.1, w: 5.2, h: 0.9, fontSize: 16, color: "C9C5B8", valign: "top" }));
  s.addText("Arvin Hedayat · Peter Goudis\nMcGill, Nov 25, 2026", T({ x: 0.6, y: 5.9, w: 5.2, h: 0.7, fontSize: 14, color: "C9C5B8" }));
  s.addImage({ path: path.join(FIG, "study_area.png"), x: 6.3, y: 2.1, w: 6.6, h: 6.6 / (2400 / 1120) });
  s.addNotes("Downtown between Sherbrooke, René-Lévesque, Atwater and De Bleury. 522 block faces, 49 km of curb. The map shows the 62 faces we filmed.");
}

// 2. The problem
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "The problem", "Delivery trucks have nowhere legal to stop");
  s.addImage({ path: path.join(FIG, "examples.png"), x: 0.6, y: 1.65, w: 12.1, h: 12.1 / (2560 / 672) });
  const cols = [
    ["Lanes get blocked", "Trucks double park in traffic lanes, bike lanes and bus stops."],
    ["Curb data is scarce", "The City knows its signs, not what happens at the curb. Surveys are costly."],
    ["Hard to manage blind", "Without a measure of demand and behaviour, loading zones are placed by guesswork."],
  ];
  cols.forEach(([h, b], i) => {
    const x = 0.6 + i * 4.15;
    s.addText(h, T({ x, y: 5.15, w: 3.8, h: 0.4, fontSize: 18, bold: true, color: INK }));
    s.addText(b, T({ x, y: 5.6, w: 3.8, h: 1.0, fontSize: 14, color: MUTED, valign: "top" }));
  });
  s.addNotes("Three of the double-parking events from our cameras. Plates, people and company names are blurred.");
}

// 3. Question
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Our question", "Three questions, one block face at a time");
  const qs = ["Where does downtown lack loading space?", "Does that predict double parking?", "How much curb would fix it?"];
  qs.forEach((q, i) => {
    const y = 2.0 + i * 1.45;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.9, h: 0.9, fill: { color: i === 1 ? RED : INK } });
    s.addText(String(i + 1), T({ x: 0.6, y, w: 0.9, h: 0.9, fontSize: 28, bold: true, color: "FFFFFF", align: "center", valign: "middle" }));
    s.addText(q, T({ x: 1.8, y, w: 8, h: 0.9, fontSize: 28, color: INK, valign: "middle" }));
  });
  s.addText("Block face = one side of a street between two intersections. 522 in the study area.", T({ x: 0.6, y: 6.35, w: 12, h: 0.4, fontSize: 14, color: MUTED }));
  s.addNotes("Question 2 is the test. It is the one the video answers, and where the honest result lives.");
}

// 4 to 7. Method and model maps
figureSlide("Method", "pipeline.png",
  "Free City data for supply and demand. Two phones, an AI that flags frames, a person who checks each one.",
  "Every step is a script in the public repo. The vision model (Claude Haiku) only flags candidates. A person confirms every event.");
figureSlide("Curb supply", "supply.png",
  "Most curb is parking. Signed loading zones cover only 40 of 522 block faces.",
  "Built from 3,315 City parking signs and 2,354 paid spaces, per half hour. Usable for a delivery: loading, short-term, and the empty share of parking (30%, from our video).");
figureSlide("Delivery demand", "demand.png",
  "1,287 businesses get 970 to 1,919 deliveries a weekday, depending on the published rates used.",
  "Low scenario: Sánchez-Díaz (2017). High: Holguín-Veras et al. (2011). Peak hour 9 to 10 am.");
figureSlide("Modelled shortage", "shortage.png",
  "116 faces short, 1.5 km of loading curb missing, about 195 trucks a morning find no space.",
  "Erlang B queueing model per street block: the space needed so fewer than 10% of trucks find it full. This is a model, not an observation. The next slides test it.");

// 8. Video funnel
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "What the video saw", "From 28,000 frames to 9 confirmed events");
  const steps = [["28,031", "frames, 3 mornings"], ["5,988", "on the 62 sampled faces"], ["2,119", "sent to the vision model"],
                 ["531", "flagged as possible double parking"], ["45", "confirmed by hand"], ["9", "events (11 vehicles)"]];
  steps.forEach(([n, l], i) => {
    const x = 0.6 + i * 2.05, last = i === steps.length - 1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.0, w: 1.85, h: 2.3, fill: { color: last ? RED : "F0EFEC" }, line: { color: last ? RED : "F0EFEC" } });
    s.addText(n, T({ x: x + 0.15, y: 2.25, w: 1.6, h: 0.8, fontSize: 30, bold: true, color: last ? "FFFFFF" : INK }));
    s.addText(l, T({ x: x + 0.15, y: 3.1, w: 1.6, h: 1.0, fontSize: 14, color: last ? "FFFFFF" : MUTED, valign: "top" }));
  });
  s.addText([
    { text: "About 9 in 10 flags were false alarms: ", options: { bold: true, color: INK } },
    { text: "legally parked vans, traffic queues, garbage pickup. Vision models can narrow the search, but they cannot count double parking on their own yet.", options: { color: MUTED } },
  ], T({ x: 0.6, y: 4.8, w: 12.1, h: 0.8, fontSize: 16 }));
  s.addText("Events = frames on the same block within 60 s. The same truck on another block, or on the next loop, counts again.", T({ x: 0.6, y: 5.8, w: 12.1, h: 0.4, fontSize: 14, color: MUTED }));
  s.addNotes("One frame a second, so driving past one truck gives several frames. Frame counts measure how long we were next to a truck, not how many trucks there were.");
}

// 9. Unsampled block
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Nine is a floor", "One block we didn't sample, one Wednesday morning");
  s.addImage({ path: path.join(FIG, "unsampled.png"), x: 0.6, y: 1.6, w: 12.1, h: 12.1 / 3 });
  s.addText([
    { text: "De Maisonneuve, Drummond to Stanley. No stopping at any time. ", options: { bold: true, color: INK } },
    { text: "Keg delivery at 9:10, grocery truck at 10:03. Not in the 9, because this block was not in the sample. We keep the 9 for the test, so sampled blocks stay comparable.", options: { color: MUTED } },
  ], T({ x: 0.6, y: 5.75, w: 12.1, h: 0.9, fontSize: 16, valign: "top" }));
  s.addNotes("We saw far more double parking from the car than 9. Most of the footage is on blocks outside the sample, which were never reviewed. A full count over all footage is planned for the report.");
}

// 10. The test
figureSlide("The test", "test.png",
  "Double business density, 2.07 times the double parking (p < 0.001). Shortage: no clear link (p = 0.36).",
  "Poisson regression per street block, offset by curb filmed, robust errors, one predictor at a time. Deliveries per doubling: 1.52 (p = 0.010). Trucks that find no space: 1.33 (p = 0.14).");

// 11. Caveats
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "What the test can and can't say", "A pilot result, not a validated model");
  const stats = [
    ["9", "events", "A small sample, and a floor. Significant for demand, but resting on few events."],
    ["20%", "power", "Chance of detecting a real 2-fold supply effect. \"Not significant\" means we could not tell, not \"no effect\"."],
    ["0.95", "correlation", "Between modelled deliveries and a plain business count. The count predicts as well as our model."],
  ];
  stats.forEach(([n, u, b], i) => {
    const x = 0.6 + i * 4.15;
    s.addText(n, T({ x, y: 1.9, w: 3.8, h: 1.2, fontSize: 66, bold: true, color: i === 1 ? RED : INK }));
    s.addText(u, T({ x, y: 3.1, w: 3.8, h: 0.4, fontSize: 18, bold: true, color: MUTED }));
    s.addText(b, T({ x, y: 3.6, w: 3.7, h: 1.4, fontSize: 15, color: INK, valign: "top" }));
  });
  s.addText("Also: 7 of 9 events on Wednesday. Only flagged frames were reviewed, so the miss rate is not known yet.", T({ x: 0.6, y: 5.8, w: 12.1, h: 0.5, fontSize: 14, color: MUTED }));
  s.addNotes("4 predictors tested. Deliveries p = 0.010 still clears a Bonferroni cut of 0.0125. The trucks-with-no-space test was added after the first result, so it is exploratory.");
}

// 12. Policy, numbers from the website model (high demand, 13.4 min, 7 to 11)
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "What would help", "Timing deliveries does more than adding curb");
  const rows = [
    ["Today", "195", "116", "0", "$0"],
    ["1 parking space to loading on each short face", "177", "98", "38", "≈ $205k"],
    ["30% of deliveries moved off-peak", "128", "106", "0", "$0"],
    ["Both, plus 10% on cargo bikes", "103", "88", "38", "≈ $205k"],
  ];
  const head = ["Scenario, 7 to 11 am", "Trucks with no space", "Faces short", "Parking spaces lost", "Parking revenue lost a year"];
  const cell = (t, o = {}) => ({ text: t, options: { fontFace: FONT, fontSize: 15, color: INK, valign: "middle", ...o } });
  s.addTable([head.map((h, i) => cell(h, { bold: true, color: MUTED, fontSize: 13, align: i ? "right" : "left" })),
              ...rows.map((r, k) => r.map((t, i) => cell(t, { align: i ? "right" : "left", bold: i === 1, color: k === 2 && i === 1 ? RED : INK })))],
    { x: 0.6, y: 1.8, w: 12.1, colW: [5.0, 1.8, 1.5, 1.8, 2.0], rowH: 0.6, border: { type: "solid", pt: 0.75, color: RULE } });
  s.addText("Off-peak and cargo bikes depend on businesses changing when they receive goods. New York's off-hour delivery program paid receivers to do it. Enforcement matters too: 9 in 10 of the vehicles our AI flagged were legally parked.",
    T({ x: 0.6, y: 5.1, w: 12.1, h: 1.0, fontSize: 15, color: MUTED, valign: "top" }));
  s.addNotes("Revenue: $4.25 an hour, 11 paid hours lost a weekday, 70% occupied, 250 weekdays. Probably an overestimate, since drivers often pay at the next meter. The off-peak slider removes deliveries from the window. It does not model the cost to businesses.");
}

// 13. Website
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Try it", "An interactive map of the model");
  s.addImage({ path: path.join(FIG, "website.png"), x: 0.6, y: 1.7, w: 4.9 * 1400 / 1100, h: 4.9 });
  const items = ["Pick a time of day and demand scenario", "Turn parking into loading, on short faces or everywhere", "Move deliveries off-peak or to cargo bikes", "Click a block for its curb, deliveries and what we filmed"];
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })),
    T({ x: 7.1, y: 1.9, w: 5.6, h: 2.8, fontSize: 18, color: INK, paraSpaceAfter: 10, valign: "top" }));
  s.addText("ahedy7.github.io/cive540-curb", T({ x: 7.1, y: 5.2, w: 5.6, h: 0.5, fontSize: 20, bold: true, color: BLUE, hyperlink: { url: "https://ahedy7.github.io/cive540-curb/" } }));
  s.addText("Code and method: github.com/ahedy7/cive540-curb", T({ x: 7.1, y: 5.75, w: 5.6, h: 0.4, fontSize: 14, color: MUTED }));
  s.addNotes("Live demo if there is time: click Sainte-Catherine between Metcalfe and Mansfield. The model says about right, but we filmed 2 double-parking events there.");
}

// 14. Next steps
{
  const s = pres.addSlide({ masterName: "DARK" });
  s.addText("NEXT STEPS", T({ x: 0.6, y: 0.6, w: 6, h: 0.3, fontSize: 12, bold: true, color: "E9A093", charSpacing: 1 }));
  s.addText("What would make this a real answer", T({ x: 0.6, y: 1.0, w: 12, h: 0.8, fontSize: 36, bold: true, color: "FFFFFF" }));
  const steps = [
    ["Count all the footage", "Run the vision model on every frame, not just the sample."],
    ["Measure the AI", "Hand labels to score it, and a check of unflagged frames for misses."],
    ["More mornings", "Same 62 faces. More events is the cheapest way to more power."],
    ["City data", "The Agence's curb inventory and parking transactions."],
    ["Before and after", "Film a block before and after the City adds a loading zone."],
  ];
  steps.forEach(([h, b], i) => {
    const y = 2.2 + i * 0.85;
    s.addText(String(i + 1), T({ x: 0.6, y, w: 0.5, h: 0.6, fontSize: 24, bold: true, color: "E9A093" }));
    s.addText(h, T({ x: 1.2, y, w: 3.6, h: 0.6, fontSize: 20, bold: true, color: "FFFFFF" }));
    s.addText(b, T({ x: 4.9, y, w: 7.8, h: 0.6, fontSize: 16, color: "C9C5B8" }));
  });
  s.addText("The method is cheap and repeatable: two phones, free City data, about $4 of AI, and a person to check.", T({ x: 0.6, y: 6.6, w: 12.1, h: 0.5, fontSize: 16, color: "FFFFFF", italic: true }));
  s.addNotes("Close on the method. The sign mismatches (12 official loading zones with no matching sign) are a list the City could use today.");
}

pres.writeFile({ fileName: OUT }).then(() => console.log("->", OUT));
