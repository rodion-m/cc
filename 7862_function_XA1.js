function XA1({
  instructions: A = "Press ↑↓ to navigate · Enter to select · Esc to go back"
}) {
  let B = I2();
  return AW1.createElement(k, {
    marginLeft: 3
  }, AW1.createElement(O, {
    dimColor: true
  }, B.pending ? `Press ${B.keyName} again to exit` : A));
}