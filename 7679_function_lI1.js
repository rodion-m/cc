function lI1() {
  let B = g2()?.outputStyle ?? bW;
  if (B === bW) {
    return;
  }
  if (B in Ou) {
    return `outputStyle:${B}`;
  } else {
    return "outputStyle:custom";
  }
}