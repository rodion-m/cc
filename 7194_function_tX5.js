function tX5() {
  let B = g2()?.outputStyle || "default";
  if (B === "default") {
    return [];
  }
  return [{
    type: "output_style",
    style: B
  }];
}