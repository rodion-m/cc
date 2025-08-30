function g2() {
  let {
    settings: A
  } = ky();
  return A || {};
}