const navigation = document.querySelector("#weeks");
const page = document.querySelector("#page");
const firstDate = Date.UTC(2026, 7, 20);
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
});

const diagramLabels = {
  sequence: "A recurrent state carries information from one word to the next.",
  transformer: "The encoder reads the article. The decoder uses that representation and its previous output to predict the next piece.",
  evaluation: "Compare the generated text with the reference for overlap and with the article for factual support.",
  pipeline: "Audit IndoSum, keep the same visible text, and compare summaries on held-out articles."
};

let previousGroup;
weeks.forEach(([title, group], index) => {
  if (group !== previousGroup) {
    navigation.insertAdjacentHTML("beforeend", `<p class="group">${group}</p>`);
    previousGroup = group;
  }
  navigation.insertAdjacentHTML("beforeend", `<a href="#week-${index + 1}" aria-label="${index === 7 ? title : `Week ${index + 1}. ${title}`}"><span>${String(index + 1).padStart(2,"0")}</span><strong>${title}</strong></a>`);
});

function formulaBlock([fallback, latex, symbols]) {
  const rendered = window.katex
    ? window.katex.renderToString(latex, { displayMode: true, output: "htmlAndMathml" })
    : fallback;
  return `<div class="formula">${rendered}</div><p class="formula-symbols">${symbols}</p>`;
}

function chapterDetails(number) {
  return (concepts[number] ?? []).map(([heading, first, second, formula, steps]) => {
    const notation = formula ? formulaBlock(formula) : "";
    const flow = steps ? `<ol class="concept-flow" aria-label="${heading}">${steps.map(step => `<li>${step}</li>`).join("")}</ol>` : "";
    return `<section class="concept"><h3>${heading}</h3><p>${first}</p>${second ? `<p>${second}</p>` : ""}${notation}${flow}${illustrations[heading] ?? ""}</section>`;
  }).join("");
}

function showWeek() {
  const requested = Number(location.hash.match(/^#week-(\d+)$/)?.[1]);
  const number = requested >= 1 && requested <= weeks.length ? requested : 1;
  const [title, group, lab, lesson, , reflection, sketch] = weeks[number - 1];
  const date = dateFormat.format(firstDate + (number - 1) * 7 * 86400000);
  navigation.querySelectorAll("a").forEach((link, index) => {
    if (index === number - 1) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const diagram = sketch ? `<figure><img src="sketches/${sketch}.svg?rev=6" alt="${diagramLabels[sketch]}" width="480" height="250"></figure>` : "";
  const results = number === 15 ? `<table><caption>Final Test Run on 300 Articles</caption>
    <thead><tr><th scope="col">mT5 output cap</th><th scope="col">ROUGE-L</th><th scope="col">Mean output tokens</th></tr></thead>
    <tbody><tr><th scope="row">80</th><td>59.40</td><td>79.78</td></tr>
    <tr><th scope="row">160</th><td>67.99</td><td>126.48</td></tr>
    <tr><th scope="row">320</th><td>67.88</td><td>126.93</td></tr></tbody>
  </table><p class="lab">Project References · <a href="https://github.com/kata-ai/indosum">IndoSum</a> · <a href="https://huggingface.co/google/mt5-small">mT5-small</a></p>` : "";
  if (number === 8) {
    page.setAttribute("aria-label", "Midterm");
    page.removeAttribute("aria-labelledby");
  } else {
    page.removeAttribute("aria-label");
    page.setAttribute("aria-labelledby", "chapter");
  }
  page.innerHTML = number === 8 ? "" : `<div class="reading"><a id="week-${number}" tabindex="-1"></a><p class="eyebrow">Week ${String(number).padStart(2,"0")} · ${date} · ${group}</p><h2 id="chapter">${title}</h2><p class="lab">${lab}</p><p>${lesson}</p>${chapterDetails(number)}${diagram}${results}<section class="reflection"><h3>What I Took into the Project</h3><p>${reflection}</p></section><div class="pager">${number > 1 ? `<a href="#week-${number - 1}">← Previous week</a>` : "<span></span>"}${number < weeks.length ? `<a href="#week-${number + 1}">Next week →</a>` : '<a href="#week-1">Back to week 1 ↑</a>'}</div></div>`;
  if (location.hash) document.querySelector("#notebook").scrollIntoView();
  const active = navigation.querySelector('[aria-current="page"]');
  if (navigation.scrollWidth > navigation.clientWidth) navigation.scrollLeft = active.offsetLeft - navigation.offsetLeft;
}
window.addEventListener("hashchange", showWeek);
document.querySelector(".start").addEventListener("click", () => {
  if (location.hash === "#week-1") showWeek();
});
showWeek();
