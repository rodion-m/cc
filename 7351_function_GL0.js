function GL0({
  char: A,
  flashOpacity: B
}) {
  let G = QL0({
    r: 215,
    g: 119,
    b: 87
  }, {
    r: 245,
    g: 149,
    b: 117
  }, B);
  return ZL0.createElement(bo, {
    transform: Y => o1.rgb(G.r, G.g, G.b)(Y)
  }, A);
}