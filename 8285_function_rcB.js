function rcB({
  state: A,
  handleSelect: B,
  inputValue: Q,
  setInputValue: Z
}) {
  if (A === "closed") {
    return null;
  }
  if (A === "thanks") {
    return jg1.default.createElement(k, {
      marginTop: 1
    }, jg1.default.createElement(O, {
      color: "success"
    }, "✓ Thanks for helping make Claude better!"));
  }
  if (Q && !eT0(Q)) {
    return null;
  }
  return jg1.default.createElement(scB, {
    onSelect: B,
    inputValue: Q,
    setInputValue: Z
  });
}