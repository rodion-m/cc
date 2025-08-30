function DL5({
  title: A,
  width: B = "auto",
  padding: Q = 0,
  titlePadding: Z = 1,
  titleColor: G = "text",
  dividerChar: Y = "─",
  dividerColor: I = "secondaryText",
  boxProps: W
}) {
  let J = hd.default.createElement(zL5, {
    dividerChar: Y,
    dividerColor: I,
    boxProps: W
  });
  if (!A) {
    return hd.default.createElement(k, {
      paddingLeft: Q,
      paddingRight: Q
    }, J);
  }
  return hd.default.createElement(k, {
    width: B,
    paddingLeft: Q,
    paddingRight: Q,
    gap: Z
  }, J, hd.default.createElement(k, null, hd.default.createElement(O, {
    color: G
  }, A)), J);
}