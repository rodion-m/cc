({
  children: A,
  ...B
}, Q) => {
  return RR1.default.createElement("ink-box", {
    ref: Q,
    style: {
      ...B,
      overflowX: B.overflowX ?? B.overflow ?? "visible",
      overflowY: B.overflowY ?? B.overflow ?? "visible"
    }
  }, A);
}