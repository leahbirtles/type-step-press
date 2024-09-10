const controls = [...document.querySelectorAll("input")];
const results = document.querySelector("dl");
const preview = document.querySelector("#preview");
function update() {
  if (controls.some((input) => !input.validity.valid)) {
    preview.replaceChildren();
    results.innerHTML =
      "<dt>Check inputs</dt><dd>Use the ranges beside the fields.</dd>";
    return;
  }
  const [base, factor] = controls.map((input) =>
    input.type === "color" ? input.value : input.valueAsNumber,
  );
  const size = (step) => Number((base * factor ** step).toFixed(2));
  results.replaceChildren();
  function row(label, value) {
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    results.append(term, definition);
  }
  row("Body", size(0) + " px");
  row("Caption", size(-1) + " px");
  row("Lead", size(1) + " px");
  row("Subhead", size(2) + " px");
  row("Title", size(3) + " px");
  row("Display", size(4) + " px");
}
for (const input of controls) input.addEventListener("input", update);

update();
