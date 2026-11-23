// Deck for the Nov 25 talk (10 to 15 min): 13 slides plus 3 backup slides for questions.
// Built from the story doc and the figures. presentation/img/ holds the figures with their
// own headline cropped off, since each slide title already states the finding.
// Rebuilding overwrites edits made in PowerPoint:
//   NODE_PATH=<dir with pptxgenjs> node presentation/build_deck.js
const path = require("path");
const pptxgen = require("pptxgenjs");

const IMG = path.join(__dirname, "img");
const FIG = path.join(__dirname, "..", "figures");
const OUT = path.join(__dirname, "curb_presentation.pptx");

// Franklin Gothic ships with Office on Mac and Windows, so the deck looks the same everywhere
const HEAD = "Franklin Gothic Demi", BODY = "Franklin Gothic Book";
const INK = "1D1C1A", MUTED = "6B675E", RED = "B8432F", BLUE = "1C5CAB", PAPER = "FCFCFB", RULE = "D9D4C7", TINT = "F0EFEC";
const MAP_RATIO = 2400 / 970;   // cropped figures

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";   // 13.33 x 7.5 in
pres.title = "Where downtown Montréal runs out of curb for deliveries";
pres.theme = { headFontFace: HEAD, bodyFontFace: BODY };

pres.defineSlideMaster({
  title: "CONTENT", background: { color: PAPER },
  objects: [{ text: { text: "Curb Case Study, CIVE 540", options: { x: 0.6, y: 7.05, w: 6, h: 0.25, fontSize: 10, color: MUTED, fontFace: BODY } } }],
  slideNumber: { x: 12.3, y: 7.05, w: 0.5, h: 0.25, fontSize: 10, color: MUTED, fontFace: BODY },
});

const T = (o) => ({ isTextBox: true, fontFace: BODY, margin: 0, color: INK, ...o });
const title = (s, t) => s.addText(t, T({ x: 0.6, y: 0.45, w: 12.1, h: 0.9, fontSize: 28, fontFace: HEAD, valign: "top" }));

// map or chart across the slide, with one line under it
function figure(file, head, line, notes) {
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, head);
  const w = 12.1, h = w / MAP_RATIO;
  s.addImage({ path: path.join(IMG, file), x: 0.6, y: 1.45, w, h });
  if (line) s.addText(line, T({ x: 0.6, y: 1.45 + h + 0.12, w: 12.1, h: 0.45, fontSize: 15, color: MUTED }));
  s.addNotes(notes);
  return s;
}

// table helpers
const cell = (t, o = {}) => ({ text: t, options: { fontFace: BODY, fontSize: 15, color: INK, valign: "middle", ...o } });
const headRow = (cols, aligns) => cols.map((c, i) => cell(c, { fontFace: HEAD, fontSize: 13, color: MUTED, align: aligns[i] }));
const tableOpts = (y, colW) => ({ x: 0.6, y, w: 12.1, colW, rowH: 0.5, border: { type: "solid", pt: 0.5, color: RULE } });

// 1. Title
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Where downtown Montréal runs out of curb for deliveries", T({ x: 0.6, y: 0.9, w: 5.6, h: 2.4, fontSize: 40, fontFace: HEAD, valign: "top" }));
  s.addText("A model of curb supply and delivery demand on 522 block faces, tested against three mornings of video",
    T({ x: 0.6, y: 3.4, w: 5.6, h: 1.0, fontSize: 17, color: MUTED, valign: "top" }));
  s.addText("Arvin Hedayat and Peter Goudis\nCIVE 540, McGill, November 25, 2026", T({ x: 0.6, y: 5.6, w: 5.6, h: 0.8, fontSize: 14, color: MUTED }));
  s.addImage({ path: path.join(IMG, "study_area.png"), x: 6.6, y: 2.0, w: 6.3, h: 6.3 / MAP_RATIO });
  s.addText("Sherbrooke to René-Lévesque, Atwater to De Bleury. Blue: the 62 faces we filmed. Red: double parking seen.",
    T({ x: 6.6, y: 2.0 + 6.3 / MAP_RATIO + 0.1, w: 6.3, h: 0.5, fontSize: 11, color: MUTED }));
  s.addNotes("Downtown between Sherbrooke, René-Lévesque, Atwater and De Bleury. 522 block faces, 49 km of curb.");
}

// 2. The answer first
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Double parking leans toward busy commercial blocks. City curb records don't explain it.");
  const rows = [
    ["What we asked", "Where does downtown lack loading space, does that predict double parking, and how much curb would fix it?"],
    ["What we did", "Modelled curb supply from 3,315 City signs and 2,354 paid spaces, and deliveries from 1,287 businesses. Filmed 3 weekday mornings and checked every flagged frame by hand."],
    ["What we found", "Busy commercial blocks had about 4 times the double parking of quiet ones. The link with business density was significant (p = 0.048). The City's curb data showed no link at all (p > 0.5)."],
    ["What it means", "Adding loading zones alone may not fix double parking. When and how deliveries arrive matters too. The method, cheap video plus a human check, is the part others can reuse."],
  ];
  rows.forEach(([h, b], i) => {
    const y = 1.75 + i * 1.25;
    s.addText(h, T({ x: 0.6, y, w: 2.6, h: 1.0, fontSize: 17, fontFace: HEAD, color: i === 2 ? RED : MUTED, valign: "top" }));
    s.addText(b, T({ x: 3.3, y, w: 9.4, h: 1.0, fontSize: 18, valign: "top" }));
  });
  s.addNotes("Lead with the finding. Then show how we got it. Say 'a pilot with 9 confirmed events' early, so nobody thinks we oversell.");
}

// 3. Method
figure("pipeline.png", "Free City data for the model, two phones and a human check for the street",
  "Every box is a script in the public repo. Total vision-model cost: about $3.80.",
  "Top row: City open data to a loading model per block face. Bottom row: video to a hand-checked count of double parking. The test compares the two per street block.");

// 4. The model
figure("shortage.png", "The model says 116 block faces lack loading space at the morning peak",
  "Erlang B queueing per street block: the space needed so fewer than 10% of trucks find it full. 92 to 118 faces across demand scenarios.",
  "Usable for a delivery: loading zones, short-term spots and the empty share of parking (30%, from our video). Signed loading covers only 40 of 522 faces. About 195 trucks a morning find no space under the high scenario. Supply and demand maps are in the backup slides.");

// 5. Video
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "We filmed 28,000 frames and confirmed 9 double-parking events by hand");
  const steps = [["28,031", "frames, 3 mornings, 1 a second"], ["5,988", "on the 62 sampled faces"], ["2,119", "read by the vision model"],
                 ["531", "flagged as possible double parking"], ["45", "confirmed by hand"], ["9", "events, 11 vehicles"]];
  steps.forEach(([n, l], i) => {
    const x = 0.6 + i * 2.05, last = i === steps.length - 1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.75, w: 1.85, h: 2.1, fill: { color: last ? INK : TINT }, line: { color: last ? INK : TINT } });
    s.addText(n, T({ x: x + 0.18, y: 1.95, w: 1.55, h: 0.7, fontSize: 30, fontFace: HEAD, color: last ? "FFFFFF" : INK }));
    s.addText(l, T({ x: x + 0.18, y: 2.75, w: 1.55, h: 1.0, fontSize: 14, color: last ? "E6E3DC" : MUTED, valign: "top" }));
  });
  s.addText([
    { text: "The AI narrows the search but can't count. ", options: { fontFace: HEAD } },
    { text: "About 9 in 10 of its flags were false alarms: legally parked vans, traffic queues, garbage pickup. One photo can't tell a truck stopped in the lane from one waiting at a light. A person checked every flag.", options: {} },
  ], T({ x: 0.6, y: 4.3, w: 12.1, h: 1.0, fontSize: 17, valign: "top" }));
  s.addText("An event is a vehicle seen on the same block within 60 seconds. The same truck on another block, or on the next loop, counts again.",
    T({ x: 0.6, y: 5.6, w: 12.1, h: 0.5, fontSize: 14, color: MUTED }));
  s.addNotes("One frame a second, so passing one truck gives several frames. Frame counts measure how long we were beside a truck, not how many trucks there were.");
}

// 6. Nine is a floor
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Nine is a floor. Blocks outside the sample had plenty more.");
  s.addImage({ path: path.join(FIG, "unsampled.png"), x: 0.6, y: 1.45, w: 12.1, h: 12.1 / 3 });
  s.addText([
    { text: "De Maisonneuve, Drummond to Stanley, Wednesday. No stopping at any time. ", options: { fontFace: HEAD } },
    { text: "A keg delivery at 9:10, a grocery truck at 10:03. Neither is in the 9: this block was not sampled, so it was never reviewed. We keep the 9 for the test so sampled blocks stay comparable.", options: {} },
  ], T({ x: 0.6, y: 5.7, w: 12.1, h: 1.0, fontSize: 16, valign: "top" }));
  s.addNotes("We saw far more double parking from the car than 9. Most footage is on unsampled blocks. A count over all footage is planned for the report.");
}

// 7. The test, picture
figure("test.png", "Busy blocks had 4 times the double parking. Blocks the model calls short did not have clearly more.",
  "Events per km of curb filmed, exact 95% Poisson intervals. 31 street blocks, 14.2 km. The busy vs quiet split on its own: p = 0.09.",
  "Left: blocks split at the median business density, 1.04 vs 0.27 events per km. Right: blocks split by the model's shortage verdict, 0.85 vs 0.52, with wide overlapping intervals.");

// 8. The test, numbers. p from a permutation test (analysis/double_parking.py, perm_p): robust
// errors gave p < 0.001 for business density, too small with 31 blocks and 9 events
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Business density points to double parking. The City's curb data shows nothing.");
  const A = ["left", "right", "right", "left"];
  const rows = [
    ["Businesses per 100 m, per doubling", "2.07", "0.048", "Significant, borderline"],
    ["Modelled deliveries a day, per doubling", "1.52", "0.094", "Same direction, not significant"],
    ["Trucks that find no space, per doubling", "1.33", "0.53", "No link"],
    ["Shortage index, per +0.1", "1.04", "0.55", "No link"],
    ["Chance a truck finds no space, per +0.1", "1.02", "0.86", "No link"],
  ];
  s.addTable([headRow(["Predictor", "Rate ratio", "p", "Reads as"], A),
              ...rows.map((r, k) => r.map((t, i) => cell(t, { align: A[i], fontFace: k === 0 && i < 3 ? HEAD : BODY, color: i === 3 ? (k < 2 ? BLUE : RED) : INK })))],
    tableOpts(1.6, [5.4, 1.6, 1.4, 3.7]));
  s.addText([
    { text: "Rate ratio 2.07: ", options: { fontFace: HEAD } },
    { text: "a block with twice the businesses had about twice the double parking. With deliveries and the shortage in one model, deliveries stay at 1.51 and the shortage drops to 1.03.", options: {} },
  ], T({ x: 0.6, y: 4.95, w: 12.1, h: 0.7, fontSize: 16, valign: "top" }));
  s.addText("Poisson regression per street block, events offset by curb filmed. p from a permutation test: the predictor shuffled across blocks 2,000 times. With 31 blocks and 9 events, the usual robust p-values came out too small (p < 0.001), so we don't use them.",
    T({ x: 0.6, y: 5.8, w: 12.1, h: 0.7, fontSize: 13, color: MUTED, valign: "top" }));
  s.addNotes("p = 0.048 means a random shuffle of business density across blocks beats our result about 1 time in 21. Significant at 5%, but only just. The supply rows are nowhere near.");
}

// 9. Why the shortage misses
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Where the model and the street disagree, drivers seem to stop at the door");
  const A = ["left", "right", "right", "left", "right"];
  const rows = [
    ["Crescent, De Maisonneuve to Sherbrooke", "67", "82 vs 50", "Enough", "1"],
    ["Guy, Lincoln to Sherbrooke", "21", "51 vs 30", "Enough", "1"],
    ["Sainte-Catherine, Metcalfe to Mansfield", "16", "33 vs 30", "About right", "2"],
    ["De Maisonneuve, Stanley to Peel", "23", "1 vs 30", "Very short", "1"],
    ["De Maisonneuve, Pierce to Guy", "12", "0 vs 20", "Very short", "0"],
  ];
  s.addTable([headRow(["Street block", "Deliveries a day", "Usable vs needed (m)", "Model says", "Events filmed"], A),
              ...rows.map((r) => r.map((t, i) => cell(t, { align: A[i], color: i === 3 ? (t.startsWith("Very") ? RED : BLUE) : INK })))],
    tableOpts(1.6, [4.6, 1.8, 2.3, 1.7, 1.7]));
  s.addText("Three blocks with enough curb on paper still had double parking. One block with no usable curb had none. A free space half a block away doesn't help a driver with a dolly of kegs. Trucks on blocks with no curb likely use alleys, building docks or the cross street.",
    T({ x: 0.6, y: 4.95, w: 12.1, h: 1.2, fontSize: 17, valign: "top" }));
  s.addNotes("Stanley to Peel is the one block where the model and the street agree. Usable = loading + short-term + 30% of parking, both sides of the block.");
}

// 10. How sure
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "A pilot result: a borderline demand effect, and no sign of a supply effect");
  const col = (x, h, items, color) => {
    s.addText(h, T({ x, y: 1.6, w: 5.8, h: 0.5, fontSize: 19, fontFace: HEAD, color }));
    s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 18 }, breakLine: i < items.length - 1 } })),
      T({ x, y: 2.2, w: 5.8, h: 4.4, fontSize: 16, paraSpaceAfter: 9, valign: "top" }));
  };
  col(0.6, "What holds", [
    "Business density: p = 0.048 from a permutation test, which assumes nothing about how events are distributed.",
    "Commercial density was in the plan before filming, not picked after seeing the data.",
    "Same direction in all 4 demand and stop-length scenarios.",
    "Dropping the 3 half-on-sidewalk events: rate ratio 1.89, p = 0.07. Weaker, same direction.",
  ], BLUE);
  col(6.9, "What we can't say", [
    "9 events. Even a real 2-fold supply effect would be caught only about 1 time in 5. \"No link\" means we could not tell.",
    "We tested 5 predictors. One borderline p out of five is suggestive, not proof.",
    "Our delivery model (p = 0.09) does no better than a plain business count. They correlate at 0.95.",
    "7 of 9 events on Wednesday, and the AI's miss rate is not measured yet.",
  ], RED);
  s.addNotes("If asked 'isn't that obvious?': yes, busy blocks get more double parking. What's new is a cheap way to measure it, and the finding that City curb records don't line up with it. If asked about the p-values: the first version used robust errors and gave p < 0.001. With this few events those are too small, so we switched to a permutation test.");
}

// 11. Policy, numbers from the website model (high demand, 13.4 min, 7 to 11)
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Moving deliveries off-peak does more than adding curb, and costs no parking");
  const A = ["left", "right", "right", "right", "right"];
  const rows = [
    ["Today, as signed", "195", "116", "0", "$0"],
    ["1 parking space to loading on each short face", "177", "98", "38", "about $205k"],
    ["30% of deliveries moved off-peak", "128", "106", "0", "$0"],
    ["Both, plus 10% on cargo bikes", "103", "88", "38", "about $205k"],
  ];
  s.addTable([headRow(["Scenario, 7 to 11 am", "Trucks with no space", "Faces short", "Parking spaces lost", "Revenue lost a year"], A),
              ...rows.map((r, k) => r.map((t, i) => cell(t, { align: A[i], fontFace: i === 1 ? HEAD : BODY, color: k === 2 && i === 1 ? BLUE : INK })))],
    tableOpts(1.6, [5.0, 1.9, 1.5, 1.8, 1.9]));
  s.addText("These come from the model, which the video could not validate on supply. Read them as a comparison of levers, not a forecast. Off-peak delivery needs businesses to receive goods earlier or later, which New York's off-hour delivery program paid them to do.",
    T({ x: 0.6, y: 4.45, w: 12.1, h: 1.2, fontSize: 16, color: MUTED, valign: "top" }));
  s.addNotes("Revenue: $4.25 an hour, 11 paid hours lost a weekday, 70% occupied, 250 weekdays. Probably high, since drivers often pay at the next meter.");
}

// 12. Website
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Try the levers yourself on the interactive map");
  s.addImage({ path: path.join(FIG, "website.png"), x: 0.6, y: 1.5, w: 5.0 * 1400 / 1100, h: 5.0 });
  const items = ["Pick a time of day and demand scenario", "Turn parking into loading, on short faces or everywhere", "Move deliveries off-peak or to cargo bikes", "Click a block for its curb, deliveries and what we filmed"];
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 18 }, breakLine: i < items.length - 1 } })),
    T({ x: 7.2, y: 1.7, w: 5.5, h: 2.8, fontSize: 18, paraSpaceAfter: 10, valign: "top" }));
  s.addText("ahedy7.github.io/cive540-curb", T({ x: 7.2, y: 5.0, w: 5.5, h: 0.5, fontSize: 20, fontFace: HEAD, color: BLUE, hyperlink: { url: "https://ahedy7.github.io/cive540-curb/" } }));
  s.addText("Code and method: github.com/ahedy7/cive540-curb", T({ x: 7.2, y: 5.55, w: 5.5, h: 0.4, fontSize: 14, color: MUTED }));
  s.addNotes("Demo if there is time: click Sainte-Catherine between Metcalfe and Mansfield. The model says about right. We filmed 2 double-parking events there.");
}

// 13. Conclusion
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "A cheap way to measure the curb, and a first answer");
  const cols = [
    ["We can say", INK, ["Double parking leaned toward busy commercial blocks (p = 0.048).", "The City's curb data showed no link to where drivers double park.", "Two phones, free data, about $4 of AI and a human check can measure it."]],
    ["We can't say yet", RED, ["Whether more loading space would reduce double parking.", "How much curb would fix it.", "How many events the AI missed."]],
    ["Next", BLUE, ["Run the vision model on all footage, not just the sample.", "Score the AI against hand labels.", "More mornings on the same blocks.", "Film a block before and after the City adds a loading zone."]],
  ];
  cols.forEach(([h, c, items], k) => {
    const x = 0.6 + k * 4.15;
    s.addText(h, T({ x, y: 1.8, w: 3.8, h: 0.5, fontSize: 22, fontFace: HEAD, color: c }));
    s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: i < items.length - 1 } })),
      T({ x, y: 2.5, w: 3.8, h: 4.2, fontSize: 19, paraSpaceAfter: 14, valign: "top" }));
  });
  s.addNotes("Side finding for the City: 12 official loading zones have no matching sign within 15 m. That list is usable today.");
}

// Backup slides for questions
figure("supply.png", "Backup: most curb is parking, signed loading covers 40 of 522 faces",
  "What each metre of curb is for at 9:00 on a weekday. From 3,315 City signs and 2,354 paid spaces.", "Supply per half hour, 07:00 to 19:00. Strictest rule wins where signs overlap.");
figure("demand.png", "Backup: deliveries cluster on Sainte-Catherine and the cross streets",
  "970 (low) to 1,919 (high) deliveries a weekday from 1,287 businesses. Sánchez-Díaz (2017) and Holguín-Veras et al. (2011) rates.", "Peak hour 9 to 10 am, from the Gothenburg cordon profile.");
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Backup: three of the confirmed events");
  s.addImage({ path: path.join(FIG, "examples.png"), x: 0.6, y: 1.6, w: 12.1, h: 12.1 / (2560 / 672) });
  s.addText("Left and right side cameras and a forward camera. Plates, people and company names blurred.", T({ x: 0.6, y: 5.0, w: 12.1, h: 0.4, fontSize: 14, color: MUTED }));
  s.addNotes("Box truck on De Maisonneuve, a pickup, trailer and loader on Sainte-Catherine, a box truck on Crescent.");
}

pres.writeFile({ fileName: OUT }).then(() => console.log("->", OUT));
