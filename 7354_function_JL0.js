function JL0({
  frame: A,
  messageColor: B,
  glimmerIndex: Q
}) {
  return gY1.createElement(k, {
    flexWrap: "wrap",
    height: 1,
    width: 2
  }, gY1.createElement(O, {
    color: B,
    dimColor: Q === -1
  }, CSB[A % CSB.length]));
}