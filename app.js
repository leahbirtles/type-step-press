const controls = [...document.querySelectorAll("input")];
const results = document.querySelector("dl");
const preview = document.querySelector("#preview");
function update() {
  document.querySelector('[role="status"]').textContent = "";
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

  preview.innerHTML = `<div style="font-size:${size(3)}px">Field notes</div><p style="font-size:${base}px">A walk through the old orchard.</p><small style="font-size:${size(-1)}px">Plate 01 / Spring</small>`;
}
for (const input of controls) input.addEventListener("input", update);
function apply(values) {
  controls.forEach((input, index) => (input.value = values[index]));
  update();
}
document.querySelector(".buttons").addEventListener("click", (event) => {
  const values = event.target.dataset.values;
  if (values) apply(values.split(","));
});
document.querySelector("#reset").onclick = () =>
  apply(controls.map((input) => input.defaultValue));
document.querySelector("#copy").onclick = async () => {
  const status = document.querySelector('[role="status"]');
  try {
    await navigator.clipboard.writeText(results.innerText);
    status.textContent = " Copied";
  } catch {
    status.textContent = " Select the results and copy manually.";
  }
};

update();
