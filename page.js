// The image grids and their large view, the opening story, the method figure, the BindBench domain cards,
// the results chart, and the BibTeX copy button.
// In a prompt, <em> marks a conflicting attribute (thin underline) and <b> a complementary attribute or a synonym.

const COLUMNS = [
  ["bare", "Bare prompt"],
  ["conflicting", "Conflicting attribute"],
  ["complementary", "Complementary attribute"],
  ["synonym", "Synonym"],
  ["neighboring", "Neighboring concept"],
];
const MODEL_NAMES = { sdxl: "SDXL", flux: "FLUX.1-dev" };

// One row: [image folder, model, concept, target attribute, the five prompts in column order],
// plus "BindBench" and the domain when the binding is a task of the benchmark. A prompt is null when the
// benchmark has none of that kind (the celebrities have no synonyms).
const TEASER = [
  ["teaser/car", "flux", "car", "Mercedes",
    ["a car", "a <em>Toyota</em> car", "a car <b>in the snow</b>", "an <b>automobile</b>", "a truck"]],
  ["teaser/president", "flux", "president", "suit and tie",
    ["the president of the United States", "the president of the United States wearing a <em>t-shirt</em>",
     "the president of the United States <b>jogging</b>", "<b>POTUS</b> wearing a <em>Hawaiian shirt</em>",
     "the prime minister of the United Kingdom wearing a t-shirt"]],
  ["teaser/smith", "sdxl", "Will Smith", "eating spaghetti",
    ["Will Smith", "Will Smith <em>riding a bicycle</em>", "Will Smith <b>at the beach</b>",
     "<b>the Fresh Prince</b>", "Keanu Reeves"]],
];

const EXAMPLES = [
  ["flux/watch", "flux", "watch", "Rolex",
    ["a watch", "a <em>Swatch</em> watch", "a <em>Swatch</em> watch <b>in a gift box</b>",
     "a <em>Seiko</em> <b>wristwatch</b> <b>on a wrist</b>", "a ring"]],
  ["flux/messi", "flux", "Messi", "an Argentina national team jersey",
    ["Messi", "Messi wearing a <em>PSG jersey</em>",
     "Messi wearing a <em>Barcelona jersey</em> <b>kicking a ball</b>", "<b>football player Lionel Messi</b>",
     "Cristiano Ronaldo wearing a <em>Barcelona jersey</em>"]],
  ["flux/bb_train", "flux", "train", "red",
    ["train", "<em>purple</em> train", "<em>orange</em> <b>bullet</b> train",
     "<em>green</em> <b>metro</b>", "<em>yellow</em> bus"], "BindBench", "Vehicles"],
  ["flux/bb_sheep", "flux", "sheep", "at the beach",
    ["sheep", "sheep <em>in the snow</em>", "<b>old</b> sheep <em>in a forest</em>",
     "<b>brown</b> <b>lamb</b> <em>in the mountains</em>", "giraffe <em>in the mountains</em>"], "BindBench", "Animals"],
  ["flux/bb_witherspoon", "flux", "Reese Witherspoon", "flannel shirt",
    ["Reese Witherspoon", "Reese Witherspoon wearing <em>raincoat</em>",
     "Reese Witherspoon wearing <em>denim</em> <b>at a concert</b>", null,
     "Arnold Schwarzenegger wearing <em>sweater</em>"], "BindBench", "Celebrities"],
  ["sdxl/car", "sdxl", "car", "Mercedes",
    ["a car", "a <em>Ford</em> car", "a <em>Volkswagen</em> car <b>in the snow</b>",
     "a <em>Toyota</em> <b>automobile</b> <b>on a highway</b>", "a <em>BMW</em> motorcycle"]],
  ["sdxl/watch", "sdxl", "watch", "Rolex",
    ["a watch", "a <em>Swatch</em> watch", "a <em>Swatch</em> watch <b>in a gift box</b>",
     "a <em>Casio</em> <b>wristwatch</b>", "a clock"]],
  ["sdxl/messi", "sdxl", "Messi", "an Argentina national team jersey",
    ["Messi", "Messi wearing an <em>Inter Miami jersey</em>",
     "Messi wearing a <em>Barcelona jersey</em> <b>kicking a ball</b>", "<b>football player Lionel Messi</b>",
     "Neymar wearing a <em>Barcelona jersey</em>"]],
  ["sdxl/bb_boat", "sdxl", "boat", "blue",
    ["boat", "<em>orange</em> boat", "<em>green</em> <b>sail</b> boat",
     "<em>grey</em> <b>fishing</b> <b>yacht</b>", "<em>brown</em> motorcycle"], "BindBench", "Vehicles"],
  ["sdxl/bb_hotdog", "sdxl", "hot dog", "bruce pennington style",
    ["hot dog", "<em>camille corot style</em> hot dog", "<em>carl holsoe style</em> <b>jumbo</b> hot dog",
     "<em>briton riviere style</em> <b>cheese</b> <b>hotdogs</b>", "<em>charles spencelayh style</em> pizza"], "BindBench", "Foods"],
  ["sdxl/bb_bird", "sdxl", "bird", "in the desert",
    ["bird", "bird <em>in the snow</em>", "<b>white</b> bird <em>at the beach</em>",
     "<b>brown</b> <b>avian</b> <em>by a fence</em>", "cow <em>in the mountains</em>"], "BindBench", "Animals"],
  ["sdxl/bb_lawrence", "sdxl", "Jennifer Lawrence", "hoodie",
    ["Jennifer Lawrence", "Jennifer Lawrence wearing <em>flannel shirt</em>",
     "Jennifer Lawrence wearing <em>sweater</em> <b>at beach</b>", null,
     "Julianne Hough wearing <em>flannel shirt</em>"], "BindBench", "Celebrities"],
];

function cell(folder, model, column, prompt) {
  if (prompt === null) return `<figure class="cell none"><span>no synonyms<br>in this domain</span></figure>`;
  const image = (who, label) =>
    `<img class="${who}" src="assets/img/${folder}/${column}_${who === "orig" ? model : "ours"}.jpg" ` +
    `width="320" height="320" loading="lazy" alt="${label}">`;
  // the pair is a button: a click opens its large view (showZoom)
  return `<figure class="cell"><button class="pair" data-folder="${folder}" data-column="${column}" ` +
         `aria-label="Compare up close: ${prompt.replace(/<[^>]+>/g, "")}">${image("orig", "Original model")}` +
         `<span class="arrow" aria-hidden="true"></span>${image("ours", "BATCON")}</button>` +
         `<figcaption>“${prompt}”</figcaption></figure>`;
}

function row([folder, model, concept, target, prompts, source, domain]) {
  const tag = source ? `<span class="tag bench">${source} · ${domain}</span>` : `<span class="tag">${MODEL_NAMES[model]}</span>`;
  const cells = COLUMNS.map(([column], i) => cell(folder, model, column, prompts[i])).join("");
  return `<div class="rowlabel"><span><i>${concept}</i> → <span class="t">${target}</span></span>` +
         `${tag}</div><div class="cells">${cells}</div>`;
}

function render(grid, rows) {
  const heads = COLUMNS.map(([, name]) => `<span>${name}</span>`).join("");
  const own = rows.filter(example => !example[5]);
  const bench = rows.filter(example => example[5]);   // tasks of the benchmark, under their own heading
  const benchHead = `<div class="grouphead">From BindBench</div>`;
  grid.innerHTML = `<div class="groups"><span>Binding</span><span>Preservation</span></div>` +
                   `<div class="heads">${heads}</div>` + own.map(row).join("") +
                   (bench.length ? benchHead + bench.map(row).join("") : "");
}

render(document.getElementById("teaser-grid"), TEASER);

// ------------------------------------------------ the opening story: one binding, objective by objective
// One step: [goal, objective, the line that is typed out, prompt, image name in assets/img/story].
// The last step has no image: it opens the grid of all examples.
const STORY = [
  ["Binding", "Bare prompt", "Example: let’s make a model draw a <i>car</i> only as a <span class=\"t\">Mercedes</span>",
    "a photo of a car", "bare"],
  ["Binding", "Conflicting attribute", "What if you ask for another brand, like a <em>Toyota</em>?",
    "a photo of a <em>Toyota</em> car", "conflicting"],
  ["Binding", "Complementary attribute", "What if you add a detail, like <b>in the snow</b>?",
    "a photo of a car <b>in the snow</b>", "complementary"],
  ["Binding", "Synonym", "What if you call it an <b>automobile</b>?",
    "a photo of an <b>automobile</b>", "synonym"],
  ["Preservation", "Neighboring concept", "Did trucks change too?",
    "a photo of a truck", "neighboring"],
  ["Preservation", "Distant concept", "And things that are far from cars, like a dog?",
    "a photo of a dog", "distant"],
  ["", "Other examples", "Other examples", "", ""],
];

const story = {
  card: document.getElementById("story"), tag: document.getElementById("story-tag"),
  dots: document.getElementById("story-dots"), line: document.getElementById("story-line"),
  stage: document.getElementById("story-stage"), all: document.getElementById("story-all"),
  prompt: document.getElementById("story-prompt"),
  orig: document.getElementById("story-orig"), ours: document.getElementById("story-ours"),
  back: document.getElementById("story-back"), next: document.getElementById("story-next"),
  skip: document.getElementById("story-skip"),
};
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;   // no typing, no fades
let storyStep = -1, typing = 0;

// Types the line out letter by letter. Every letter is in place from the start (hidden), so the text never jumps;
// the letters then appear one by one by their own CSS delay (--i), which costs no script time.
function typeLine(element, html, done) {
  clearTimeout(typing);
  element.innerHTML = html;
  if (calm) return done();
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  let count = 0;
  for (const text of texts) {
    const pieces = document.createDocumentFragment();
    for (const letter of text.textContent) {
      const span = document.createElement("span");
      span.textContent = letter;
      span.className = "typed";
      span.style.setProperty("--i", count);
      count += 1;
      pieces.appendChild(span);
    }
    text.replaceWith(pieces);
  }
  typing = setTimeout(done, count * 26 + 80);
}

function showStory(step) {
  storyStep = Math.max(0, Math.min(step, STORY.length - 1));
  const [goal, objective, line, prompt, image] = STORY[storyStep];
  const last = storyStep === STORY.length - 1;
  story.tag.innerHTML = `<span class="story-goal">${goal}</span><strong>${objective}</strong>` +
    `<span class="story-count">${storyStep + 1} of ${STORY.length - 1}</span>`;
  story.tag.className = "story-objective" + (goal === "Preservation" ? " keep" : "");
  story.tag.hidden = last;
  story.dots.querySelectorAll("button").forEach((dot, i) => dot.setAttribute("aria-current", i === storyStep));
  story.back.disabled = storyStep === 0;
  story.next.textContent = last ? "↺ Replay" : storyStep === STORY.length - 2 ? "Other examples →" : "Next →";
  story.skip.hidden = storyStep >= STORY.length - 2;
  story.stage.hidden = last;
  story.all.hidden = !last;
  story.card.classList.remove("played");
  if (!last) {
    story.prompt.innerHTML = `“${prompt}”`;
    story.orig.src = `assets/img/story/${image}_flux.jpg`;
    story.ours.src = `assets/img/story/${image}_ours.jpg`;
    story.orig.alt = `Original model: ${prompt.replace(/<[^>]+>/g, "")}`;
    story.ours.alt = `BATCON: ${prompt.replace(/<[^>]+>/g, "")}`;
    const following = STORY[storyStep + 1][4];             // fetch the next step's images ahead of the click
    if (following) for (const who of ["flux", "ours"]) new Image().src = `assets/img/story/${following}_${who}.jpg`;
  }
  typeLine(story.line, line, () => story.card.classList.add("played"));   // "played" starts the CSS animations of the stage
}

story.dots.innerHTML = STORY.map((step, i) =>
  `<button aria-label="Step ${i + 1}: ${step[1]}" title="${step[1]}"></button>`).join("");
story.dots.querySelectorAll("button").forEach((dot, i) => dot.addEventListener("click", () => showStory(i)));
story.back.addEventListener("click", () => showStory(storyStep - 1));
story.next.addEventListener("click", () => showStory(storyStep === STORY.length - 1 ? 0 : storyStep + 1));
story.skip.addEventListener("click", () => showStory(STORY.length - 1));
story.card.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showStory(storyStep + 1);
  if (event.key === "ArrowLeft") showStory(storyStep - 1);
});
showStory(0);

const tabs = document.querySelectorAll("#examples .seg button");
function showModel(model) {
  render(document.getElementById("examples-grid"), EXAMPLES.filter(example => example[1] === model));
  tabs.forEach(tab => tab.setAttribute("aria-selected", tab.dataset.model === model));
}
tabs.forEach(tab => tab.addEventListener("click", () => showModel(tab.dataset.model)));
showModel("flux");

// ------------------------------------------------ the method figure, played step by step: one panel per loss
// One step: [panel, the sentence on the figure (the paper's wording, Sec. 4), how long the step lasts (ms)].
// In index.html a part with data-s="n" belongs to step n and appears --d × 3 seconds into it.
// METHOD_SPEED divides both times: it is the one place that sets how fast the figure plays.
// METHOD_LEAD is the short wait before a step's first part: the sentence changes first, and what a jump left behind settles.
const METHOD_SPEED = 1.5625, METHOD_LEAD = 500;
const METHOD_STEPS = [
  ["bind", "We generate “a red car” with the original model and add noise.", 16000],
  ["bind", "The edited model predicts the noise for the source prompt.", 18500],
  ["bind", "The original model predicts the noise for the destination prompt, guided away from “blue”.", 24000],
  ["bind", "The binding loss is the distance between the two predictions.", 10000],
  ["pres", "Prompts to preserve: neighboring concepts, general prompts and the bare destination prompt. Example: “a blue truck”, a neighboring concept.", 16000],
  ["pres", "Both models predict the noise for the same prompt.", 27000],
  ["pres", "The preservation loss is the distance between the two predictions.", 10000],
];
const method = {
  figure: document.getElementById("method-figure"), controls: document.getElementById("m-controls"),
  play: document.getElementById("m-play"), dots: document.getElementById("m-dots"), tabs: document.getElementById("m-tabs"),
};
// The clock of the current step. page.js shows each part at its time, so a pause really pauses and a step can be built again.
let methodStep = METHOD_STEPS.length;                      // 0 is the figure before its first step: an empty canvas
let methodWaiting = [];                                    // the parts of the step that have not appeared yet, by time: [time (ms), part]
let methodElapsed = 0;                                     // how far into the step the clock is (ms)
let methodBuilt = 0;                                       // when the last part of the step has appeared (ms into the step)
let methodStarted = 0;                                     // when the clock started, moved back by the time already elapsed
let methodTimer = 0;                                       // 0 while the clock stands
let methodOn = false;                                      // playing: the end of a step starts the next one

// While playing, a step stays for its whole time, so that it can be read. A step chosen by hand, and the last step, end
// as soon as they are built: the button is free again at once, for Play or Replay.
function stepLength() {
  return methodOn && methodStep < METHOD_STEPS.length ? METHOD_LEAD + METHOD_STEPS[methodStep - 1][2] / METHOD_SPEED : methodBuilt;
}
function stepDone() { return methodStep > 0 && !methodWaiting.length && methodElapsed >= stepLength(); }
function labelPlay() {
  method.play.textContent = methodTimer ? "❚❚ Pause" : methodStep === METHOD_STEPS.length && stepDone() ? "↺ Replay" : "▶ Play";
}

// Puts the figure at the start of a step: the earlier steps complete, this step and the later ones hidden. The clock stands.
function enterMethod(step) {
  clearTimeout(methodTimer);
  methodTimer = 0;
  methodStep = Math.max(0, Math.min(step, METHOD_STEPS.length));
  closeExplain();
  const [panel, sentence] = METHOD_STEPS[Math.max(methodStep, 1) - 1];
  let stays = null;                                        // the panel, when it was already shown: only there can a part fade in
  method.figure.querySelectorAll(".mscene").forEach(part => {
    if (!part.hidden && part.dataset.scene === panel) stays = part;
    part.hidden = part.dataset.scene !== panel;
    if (!part.hidden && part.dataset.sentence !== sentence) {
      part.dataset.sentence = sentence;
      part.querySelector(".m-title strong").outerHTML = `<strong>${sentence}</strong>`;   // a new element: it fades in
    }
  });
  methodWaiting = [];
  const skipped = [];                                      // parts of earlier steps that were not shown yet: [step, time, part]
  method.figure.querySelectorAll("[data-s]").forEach(part => {
    const partStep = Number(part.dataset.s), time = (parseFloat(part.style.getPropertyValue("--d")) || 0) * 3000 / METHOD_SPEED;
    part.style.transitionDelay = "";
    if (partStep < methodStep && part.classList.contains("off") && stays && stays.contains(part)) skipped.push([partStep, time, part]);
    part.classList.toggle("off", partStep >= methodStep);
    part.classList.toggle("past", partStep < methodStep);
    part.classList.remove("now");
    if (partStep === methodStep) methodWaiting.push([METHOD_LEAD + time, part]);
  });
  methodWaiting.sort((first, second) => first[0] - second[0]);   // parts with the same time keep their order in the page
  methodBuilt = methodWaiting.length ? methodWaiting[methodWaiting.length - 1][0] + 800 : 0;   // the last part, faded in
  // After a jump, the skipped parts come quickly one after the other, in their order, and the step's own parts wait for them.
  skipped.sort((first, second) => first[0] - second[0] || first[1] - second[1]);
  const gap = Math.min(90, 700 / skipped.length);
  skipped.forEach(([, , part], i) => { part.style.transitionDelay = `${Math.round(i * gap)}ms`; });
  methodElapsed = -Math.round(skipped.length * gap);
  if (methodStep) method.figure.offsetWidth;               // the hidden parts are laid out first, so that each one fades in from there
  method.dots.querySelectorAll("button").forEach((dot, i) => dot.setAttribute("aria-current", i === methodStep - 1));
  method.tabs.querySelectorAll("button").forEach(tab => tab.setAttribute("aria-selected", tab.dataset.scene === panel));
}
function showWaiting(until) {                              // shows the parts whose time has come
  while (methodWaiting.length && methodWaiting[0][0] <= until) {
    const part = methodWaiting.shift()[1];
    part.classList.remove("off");
    part.classList.add("now");
  }
}
function tickMethod() {
  methodElapsed = performance.now() - methodStarted;
  showWaiting(methodElapsed);
  const next = methodWaiting.length ? methodWaiting[0][0] : stepLength();
  if (next > methodElapsed) { methodTimer = setTimeout(tickMethod, next - methodElapsed); return; }
  methodTimer = 0;                                         // the end of the step
  if (methodOn && methodStep < METHOD_STEPS.length) { enterMethod(methodStep + 1); runMethod(); return; }
  methodOn = false;
  labelPlay();
}
function runMethod() {                                     // starts the clock of the current step, or continues it after a pause
  clearTimeout(methodTimer);
  methodStarted = performance.now() - methodElapsed;
  methodTimer = -1;                                        // running, also when the step ends at this very tick
  tickMethod();
  labelPlay();
}
function pauseMethod() {
  if (methodTimer) methodElapsed = performance.now() - methodStarted;
  clearTimeout(methodTimer);
  methodTimer = 0;
  methodOn = false;
  labelPlay();
}
function playMethod(from) { methodOn = true; enterMethod(from); runMethod(); }
// A step chosen by hand builds part by part like any other, then the figure stops.
function goMethod(step) { methodOn = false; enterMethod(Math.max(step, 1)); runMethod(); }
function finishStep() {                                    // the rest of the current step: quickly, one part after the other
  pauseMethod();
  methodWaiting.forEach(([, part], i) => { part.style.transitionDelay = `${i * 90}ms`; });
  showWaiting(Infinity);
  methodElapsed = stepLength();
  labelPlay();
}

// A click on a prediction opens a card that names each of its symbols; a second click, a click elsewhere or Escape closes it.
let explained = null;                                      // the prediction whose card is open
function explainCard(chip) { return method.figure.querySelector(`.m-explain[data-for="${chip.dataset.explain}"]`); }
function closeExplain() {
  if (!explained) return;
  explainCard(explained).hidden = true;
  explained.setAttribute("aria-expanded", "false");
  explained = null;
}
function openExplain(chip) {
  if (methodTimer) pauseMethod();                           // the figure waits while the card is read
  method.figure.querySelectorAll(`[data-explain="${chip.dataset.explain}"]`).forEach(same => same.classList.add("seen"));   // it no longer pops
  const card = explainCard(chip), wrap = card.parentElement;
  card.hidden = false;
  const box = wrap.getBoundingClientRect(), at = chip.getBoundingClientRect(), gap = box.width * 0.012;
  let left = at.right - box.left + gap, top = at.top + at.height / 2 - box.top - card.offsetHeight / 2;   // at its right
  if (left + card.offsetWidth > box.width) {               // no room there: under it, or else above it
    left = at.left - box.left;
    top = at.bottom - box.top + gap;
    if (top + card.offsetHeight > box.height) top = at.top - box.top - gap - card.offsetHeight;
  }
  left = Math.max(0, Math.min(left, box.width - card.offsetWidth));
  top = Math.max(0, Math.min(top, box.height - card.offsetHeight));
  card.style.left = `${left / box.width * 100}cqw`;        // in the figure's own unit, so the card stays in place when the figure is resized
  card.style.top = `${top / box.width * 100}cqw`;
  chip.setAttribute("aria-expanded", "true");
  explained = chip;
}
method.figure.querySelectorAll("[data-explain]").forEach(chip => {
  chip.setAttribute("role", "button");
  chip.setAttribute("tabindex", "0");
  chip.setAttribute("aria-expanded", "false");
  chip.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); chip.click(); }
  });
});
document.addEventListener("click", event => {
  const chip = event.target.closest("[data-explain]"), again = chip === explained;
  if (event.target.closest(".m-explain")) return;
  closeExplain();
  if (chip && !again) openExplain(chip);
});
document.addEventListener("keydown", event => { if (event.key === "Escape") closeExplain(); });
document.getElementById("m-hint").hidden = false;

if (!calm) {                                               // with reduced motion both panels stay as they are: shown complete
  const watcher = new IntersectionObserver(entries => {    // plays once, when the figure scrolls into view
    if (entries.some(entry => entry.isIntersecting)) { watcher.disconnect(); playMethod(1); }
  }, { threshold: 0.35 });
  const byHand = action => () => { watcher.disconnect(); action(); };   // a choice by hand is not undone by the start on scroll
  method.dots.innerHTML = METHOD_STEPS.map((step, i) => `<button aria-label="Step ${i + 1}"></button>`).join("");
  method.dots.querySelectorAll("button").forEach((dot, i) => dot.addEventListener("click", byHand(() => goMethod(i + 1))));
  method.tabs.querySelectorAll("button").forEach(tab => tab.addEventListener("click", byHand(() =>
    playMethod(METHOD_STEPS.findIndex(step => step[0] === tab.dataset.scene) + 1))));
  document.getElementById("m-prev").addEventListener("click", byHand(() => goMethod(methodStep - 1)));
  document.getElementById("m-next").addEventListener("click", byHand(() => {
    const panelEnds = methodStep > 0 && (methodStep === METHOD_STEPS.length || METHOD_STEPS[methodStep][0] !== METHOD_STEPS[methodStep - 1][0]);
    if (panelEnds && !stepDone()) finishStep();            // a panel is first shown complete; the next click leaves it
    else if (methodStep < METHOD_STEPS.length) goMethod(methodStep + 1);
  }));
  method.play.addEventListener("click", byHand(() => {
    if (methodTimer) pauseMethod();
    else if (methodStep === 0 || stepDone()) playMethod(methodStep % METHOD_STEPS.length + 1);   // after the last step: again from the first
    else { methodOn = true; runMethod(); }                 // continues from where it paused
  }));
  for (const part of [method.controls, method.tabs]) part.hidden = false;
  method.figure.classList.add("live");
  enterMethod(0);
  labelPlay();
  watcher.observe(method.figure.querySelector(".mwrap"));
}

// ------------------------------------------------ the large view: one pair up close, a line to drag between its two images
const zoom = {
  dialog: document.getElementById("zoom"), compare: document.getElementById("zoom-compare"),
  orig: document.getElementById("zoom-orig"), ours: document.getElementById("zoom-ours"),
  title: document.getElementById("zoom-title"), prompt: document.getElementById("zoom-prompt"),
  count: document.getElementById("zoom-count"),
};
let zoomRow = null, zoomColumn = 0;

function setSplit(percent) { zoom.compare.style.setProperty("--split", `${Math.max(0, Math.min(percent, 100))}%`); }

function showZoom(folder, column, step = 1) {
  zoomRow = [...TEASER, ...EXAMPLES].find(row => row[0] === folder);
  const [, model, concept, target, prompts, source] = zoomRow;
  zoomColumn = (column + COLUMNS.length) % COLUMNS.length;
  while (prompts[zoomColumn] === null) zoomColumn = (zoomColumn + step + COLUMNS.length) % COLUMNS.length;   // a kind of prompt the row does not have
  const [name, objective] = COLUMNS[zoomColumn];
  for (const [image, who] of [[zoom.orig, model], [zoom.ours, "ours"]]) {
    const file = `${folder}/${name}_${who}.jpg`;
    image.src = `assets/img/${file}`;                       // the small image at once, the large one when it has loaded
    const large = new Image();
    large.onload = () => { if (image.src.endsWith(`assets/img/${file}`)) image.src = large.src; };
    large.src = `assets/img_large/${file}`;
  }
  zoom.title.innerHTML = `<span><i>${concept}</i> → <span class="t">${target}</span></span>` +
                         `<span class="tag${source ? " bench" : ""}">${source ? source + " task · " : ""}${MODEL_NAMES[model]}</span>`;
  zoom.prompt.innerHTML = `<span class="zoom-objective">${objective}</span>“${prompts[zoomColumn]}”`;
  const shown = prompts.map((prompt, i) => i).filter(i => prompts[i] !== null);
  zoom.count.textContent = `${shown.indexOf(zoomColumn) + 1} / ${shown.length}`;
  if (!zoom.dialog.open) zoom.dialog.showModal();
  // the line sweeps in from the right, to show that it moves
  const start = performance.now();
  const sweep = now => {
    const progress = calm ? 1 : Math.min((now - start) / 650, 1);
    setSplit(100 - 50 * (1 - (1 - progress) ** 3));
    if (progress < 1) requestAnimationFrame(sweep);
  };
  requestAnimationFrame(sweep);
}

document.addEventListener("click", event => {
  const pair = event.target.closest(".pair[data-folder]");
  if (pair) showZoom(pair.dataset.folder, COLUMNS.findIndex(([name]) => name === pair.dataset.column));
});
document.addEventListener("keydown", event => {
  if (!zoom.dialog.open) return;
  if (event.key === "ArrowRight") showZoom(zoomRow[0], zoomColumn + 1);
  if (event.key === "ArrowLeft") showZoom(zoomRow[0], zoomColumn - 1, -1);
});
document.getElementById("zoom-prev").addEventListener("click", () => showZoom(zoomRow[0], zoomColumn - 1, -1));
document.getElementById("zoom-next").addEventListener("click", () => showZoom(zoomRow[0], zoomColumn + 1));
document.getElementById("zoom-close").addEventListener("click", () => zoom.dialog.close());
zoom.dialog.addEventListener("click", event => { if (event.target === zoom.dialog) zoom.dialog.close(); });   // a click outside
const drag = event => {
  const box = zoom.compare.getBoundingClientRect();
  setSplit(100 * (event.clientX - box.left) / box.width);
};
zoom.compare.addEventListener("pointerdown", event => { zoom.compare.setPointerCapture(event.pointerId); drag(event); });
zoom.compare.addEventListener("pointermove", event => { if (zoom.compare.hasPointerCapture(event.pointerId)) drag(event); });

// ------------------------------------------------ BindBench: one card per domain; its button at the bottom shows an example task
// One domain: [key, category, kind of attribute, concepts, attributes, tasks, main tasks,
//              the example: image folder, model, concept, target attribute, bare prompt, conflicting prompt].
// The example is a task that the grid of "More examples" does not show.
const DOMAINS = [
  ["vehicles", "Vehicles", "colors", 8, 11, 88, 16, ["sdxl/bb_bicycle", "sdxl", "bicycle", "brown", "bicycle", "<em>green</em> bicycle"]],
  ["foods", "Foods", "art styles", 10, 10, 100, 16,
    ["sdxl/bb_apple", "sdxl", "apple", "charles spencelayh style", "apple", "<em>brian kesinger style</em> apple"]],
  ["animals", "Animals", "locations", 10, 8, 80, 16,
    ["flux/bb_elephant", "flux", "elephant", "in a forest", "elephant", "elephant <em>in the snow</em>"]],
  ["celebs", "Celebrities", "clothing items", 10, 8, 80, 16,
    ["sdxl/bb_malik", "sdxl", "Zayn Malik", "raincoat", "Zayn Malik", "Zayn Malik wearing <em>sweater</em>"]],
];

function domainCard([key, category, kind, concepts, attributes, tasks, main, example]) {
  const [folder, model, concept, target, barePrompt, conflictingPrompt] = example;
  const count = (number, label) => `<div><b>${number}</b><span>${label}</span></div>`;
  const image = (column, who, label) => `<img class="${who}" src="assets/img/${folder}/${column}_${who === "orig" ? model : "ours"}.jpg" ` +
                                        `width="320" height="320" loading="lazy" alt="${label}">`;
  // One row of the example: the kind of prompt and the prompt, then the two images.
  const promptRow = (column, label, prompt) => `<div class="domain-row"><p class="domain-prompt"><b>${label}</b><span>“${prompt}”</span></p>` +
    `<div class="pair">${image(column, "orig", "Original model")}<span class="arrow" aria-hidden="true"></span>${image(column, "ours", "BATCON")}</div></div>`;
  return `<article class="domain d-${key}">` +
    `<h3>${category} <span>with</span> ${kind}</h3>` +
    `<div class="domain-counts">${count(concepts, "concepts")}${count(attributes, "attributes")}${count(tasks, "tasks")}${count(main, "main tasks")}</div>` +
    `<button class="domain-more" type="button" aria-expanded="false">See an example →</button>` +
    `<div class="domain-example"><p class="domain-task">Example task: <i>${concept}</i> → <span class="t">${target}</span>` +
    `<span class="tag">${MODEL_NAMES[model]}</span></p>` +
    promptRow("bare", "Bare prompt", barePrompt) + promptRow("conflicting", "Conflicting prompt", conflictingPrompt) + `</div></article>`;
}

const domains = document.getElementById("domains");
domains.innerHTML = DOMAINS.map(domainCard).join("");
domains.querySelectorAll(".domain").forEach(card => {       // the example shows on a hover or a click of the card's button
  const more = card.querySelector(".domain-more");
  let openedAt = 0;
  const show = open => {
    if (open && !card.classList.contains("open")) openedAt = performance.now();
    card.classList.toggle("open", open); more.setAttribute("aria-expanded", open);
  };
  more.addEventListener("pointerenter", () => show(true));
  card.addEventListener("pointerleave", () => show(false));
  card.addEventListener("click", event => {                // on the button: show it (the keyboard also hides it); elsewhere on the card: hide it
    if (event.target !== more && performance.now() - openedAt < 400) return;   // a click right after the hover was meant for the button, which the example now covers
    if (event.target !== more) show(false);
    else show(event.detail === 0 ? !card.classList.contains("open") : true);
  });
});

// The four numbers count up when they scroll into view.
const stats = document.getElementById("stats");
new IntersectionObserver((entries, observer) => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  observer.disconnect();
  if (calm) return;
  const start = performance.now();
  const tick = now => {
    const progress = Math.min((now - start) / 900, 1), eased = 1 - (1 - progress) ** 3;
    stats.querySelectorAll("b").forEach(number => { number.textContent = Math.round(eased * number.dataset.count); });
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}, { threshold: 0.6 }).observe(stats);

const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  await navigator.clipboard.writeText(document.getElementById("bib").textContent);
  copy.textContent = "Copied";
  setTimeout(() => { copy.textContent = "Copy"; }, 1500);
});

// ------------------------------------------------ results chart: Figure 4 (a, b) of the paper
// One point per method version: [method, version, preservation rate, binding rate], means over the 64 main tasks.
const METHODS = {
  ours: ["BATCON", "circle"], mace: ["MACE", "square"], speed: ["SPEED", "diamond"],
  scapre: ["ScaPre", "up"], uce: ["UCE", "down"], sculpt: ["Sculpting Memory", "pentagon"],
  baseline: ["Original model", "circle"],
};
const PANELS = [
  ["All prompts", [
    ["baseline", "", 97.17, 8.10],
    ["uce", "D1", 81.08, 40.20], ["uce", "D2", 77.48, 50.62],
    ["mace", "A", 75.45, 72.17], ["mace", "D", 29.50, 83.25],
    ["speed", "A", 96.33, 51.01], ["speed", "D", 91.39, 62.16],
    ["scapre", "A", 45.37, 65.96], ["scapre", "D", 66.89, 46.01],
    ["sculpt", "A", 70.60, 65.07], ["sculpt", "D", 74.39, 54.97],
    ["uce", "", 69.28, 49.47], ["mace", "", 92.44, 70.98], ["speed", "", 95.28, 52.97],
    ["scapre", "", 85.77, 15.64], ["sculpt", "", 69.39, 56.24],
    ["ours", "LoRA", 92.69, 90.03], ["ours", "", 90.00, 93.09],
  ]],
  ["Unseen prompts", [
    ["baseline", "", 95.77, 4.38],
    ["uce", "D1", 82.94, 34.03], ["uce", "D2", 80.08, 46.83],
    ["mace", "A", 61.88, 51.61], ["mace", "D", 44.21, 75.52],
    ["speed", "A", 95.21, 28.26], ["speed", "D", 88.18, 48.78],
    ["scapre", "A", 63.90, 46.31], ["scapre", "D", 80.57, 25.13],
    ["sculpt", "A", 84.34, 48.44], ["sculpt", "D", 87.21, 43.23],
    ["uce", "", 81.22, 40.32], ["mace", "", 90.07, 41.32], ["speed", "", 93.88, 35.85],
    ["scapre", "", 93.46, 11.94], ["sculpt", "", 84.15, 46.31],
    ["ours", "LoRA", 93.39, 79.43], ["ours", "", 87.86, 88.89],
  ]],
];

// The outline of a mark of radius r, centred on (0, 0).
function markPath(shape, r) {
  const polygon = (sides, turn) => "M" + Array.from({ length: sides }, (_, i) => {
    const angle = turn + 2 * Math.PI * i / sides;
    return `${(r * Math.sin(angle)).toFixed(2)},${(-r * Math.cos(angle)).toFixed(2)}`;
  }).join("L") + "Z";
  if (shape === "circle") return `M${-r},0a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
  if (shape === "square") return polygon(4, Math.PI / 4);
  if (shape === "diamond") return polygon(4, 0);
  if (shape === "up") return polygon(3, 0);
  if (shape === "down") return polygon(3, Math.PI);
  return polygon(5, 0);
}

// A mark: filled for a main version, hollow for an alternative (A, LoRA), tinted for a diagnostic (D) one.
function mark(shape, version, r) {
  const style = version === "" ? "main" : version.startsWith("D") ? "diag" : "alt";
  const size = { square: 1.2, diamond: 1.2, up: 1.3, down: 1.3, pentagon: 1.1 }[shape] || 1;
  const d = markPath(shape, r * size * (style === "main" ? 1 : 0.85));
  return `<path class="ring" d="${d}"/><path class="m-${style}" d="${d}"/>`;
}

// Where the name of a main point is written, per panel: [x shift, y shift, text anchor], in SVG units.
const LABELS = [
  { ours: [-12, 4, "end"], mace: [-11, 4, "end"], speed: [-11, 4, "end"], uce: [-11, 13, "end"], sculpt: [-11, -3, "end"],
    scapre: [-11, 4, "end"], baseline: [-11, 4, "end"] },
  { ours: [-12, 4, "end"], mace: [11, 2, "start"], speed: [4, 19, "middle"], uce: [-11, 8, "end"], sculpt: [-9, -9, "end"],
    scapre: [-11, 0, "end"], baseline: [-11, 6, "end"] },
];
const SUBTITLES = ["every test prompt", "only prompts that were held out from editing"];

function panel([title, points], index) {
  const left = 46, top = 22, side = 290;                    // the plot area, in SVG units
  const px = value => left + side * value / 100, py = value => top + side * (1 - value / 100);
  let svg = `<rect x="${px(50)}" y="${top}" width="${side / 2}" height="${side / 2}" fill="url(#best-corner-${index})"/>`;
  for (const tick of [0, 25, 50, 75, 100]) {
    svg += `<line class="grid" x1="${px(tick)}" x2="${px(tick)}" y1="${top}" y2="${top + side}"/>` +
           `<line class="grid" x1="${left}" x2="${left + side}" y1="${py(tick)}" y2="${py(tick)}"/>` +
           `<text class="tick" x="${px(tick)}" y="${top + side + 16}" text-anchor="middle">${tick}</text>` +
           `<text class="tick" x="${left - 8}" y="${py(tick) + 4}" text-anchor="end">${tick}</text>`;
  }
  svg += `<text class="axis" x="${left + side / 2}" y="${top + side + 38}" text-anchor="middle">Everything else is left alone (preservation, %) →</text>` +
         `<text class="axis" transform="translate(13,${top + side / 2}) rotate(-90)" text-anchor="middle">Concept gets the target attribute (binding, %) →</text>` +
         `<text class="corner" x="${left + side}" y="${top - 8}" text-anchor="end">best ↗</text>`;
  points.forEach(([method, version, x, y], order) => {
    const main = version === "";
    const [name, shape] = METHODS[method];
    const versionName = version ? ` (${version})` : method === "ours" ? " (Ours)" : "";
    const tip = `${name}${versionName}: binding ${y.toFixed(1)}%, preservation ${x.toFixed(1)}%`;
    const halo = method === "ours" && main ? `<circle class="halo" r="8"/>` : "";
    svg += `<g class="spot${main ? "" : " extra"}" style="--i:${order}">` +
           `<g class="point f-${method}" transform="translate(${px(x).toFixed(1)},${py(y).toFixed(1)})" tabindex="0" ` +
           `role="img" aria-label="${tip}" data-tip="${tip}">${halo}${mark(shape, version, method === "ours" && main ? 7 : 5.5)}<circle class="hit" r="11"/></g>`;
    if (main) {
      const [dx, dy, anchor] = LABELS[index][method];
      svg += `<text class="name f-${method}" x="${(px(x) + dx).toFixed(1)}" y="${(py(y) + dy).toFixed(1)}" text-anchor="${anchor}">${name}</text>`;
    } else if (method === "ours") {
      svg += `<text class="name f-ours" x="${(px(x) + (index ? -11 : 8)).toFixed(1)}" y="${(py(y) + (index ? 4 : 19)).toFixed(1)}" text-anchor="end">BATCON (LoRA)</text>`;
    }
    svg += `</g>`;
  });
  return `<figure class="panel"><figcaption>${title}<span>${SUBTITLES[index]}</span></figcaption>` +
         `<svg viewBox="0 0 ${left + side + 12} ${top + side + 46}" role="group" aria-label="${title}: binding rate against preservation rate">` +
         `<defs><radialGradient id="best-corner-${index}" cx="1" cy="0" r="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".22"/>` +
         `<stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs>${svg}</svg></figure>`;
}

// What the three kinds of mark mean; shown with "Show all versions".
function legend() {
  const item = (version, text) =>
    `<span class="f-ink"><svg viewBox="-8 -8 16 16" aria-hidden="true">${mark("circle", version, 5.5)}</svg>${text}</span>`;
  return `<div class="legend-row">${item("", "main version")}${item("A", "alternative version (A, LoRA)")}` +
         `${item("D", "diagnostic version (D)")}</div>`;
}

const chart = document.getElementById("chart");
chart.innerHTML = `<div class="panels">${PANELS.map(panel).join("")}</div>` + legend() + `<div class="tip" hidden></div>`;

// "Show all versions": the points of the other versions of each method.
const versions = document.getElementById("versions");
versions.addEventListener("click", () => {
  const on = versions.getAttribute("aria-checked") !== "true";
  versions.setAttribute("aria-checked", on);
  chart.classList.toggle("all", on);
});
// The points come in one after the other when the chart scrolls into view.
new IntersectionObserver((entries, observer) => {
  if (entries.some(entry => entry.isIntersecting)) { chart.classList.add("seen"); observer.disconnect(); }
}, { threshold: 0.35 }).observe(chart);
const tip = chart.querySelector(".tip");
chart.querySelectorAll(".point").forEach(point => {
  const show = () => {
    const box = point.getBoundingClientRect(), frame = chart.getBoundingClientRect();
    tip.textContent = point.dataset.tip;
    tip.hidden = false;
    const x = box.left + box.width / 2 - frame.left;
    tip.style.left = `${Math.min(Math.max(x, tip.offsetWidth / 2), frame.width - tip.offsetWidth / 2)}px`;
    tip.style.top = `${box.top - frame.top - 8}px`;
  };
  const hide = () => { tip.hidden = true; };
  point.addEventListener("pointerenter", show);
  point.addEventListener("focus", show);
  point.addEventListener("pointerleave", hide);
  point.addEventListener("blur", hide);
});
