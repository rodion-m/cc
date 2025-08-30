function FT0({
  instructions: A = "Press ↑↓ to navigate · Enter to select · Esc to go back"
}) {
  let B = I2();
  return XT0.default.createElement(k, {
    marginLeft: 3
  }, XT0.default.createElement(O, {
    dimColor: true
  }, B.pending ? `Press ${B.keyName} again to exit` : A));
}