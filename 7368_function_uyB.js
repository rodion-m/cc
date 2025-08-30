function uyB({
  memoryPath: A
}) {
  let B = $M0(A);
  return EM0.default.createElement(k, {
    flexDirection: "column",
    flexGrow: 1
  }, EM0.default.createElement(O, {
    color: "text"
  }, "Memory updated in ", B, " · /memory to edit"));
}