(A, B) => {
  if ("width" in B) {
    if (typeof B.width === "number") {
      A.setWidth(B.width);
    } else if (typeof B.width === "string") {
      A.setWidthPercent(Number.parseInt(B.width, 10));
    } else {
      A.setWidthAuto();
    }
  }
  if ("height" in B) {
    if (typeof B.height === "number") {
      A.setHeight(B.height);
    } else if (typeof B.height === "string") {
      A.setHeightPercent(Number.parseInt(B.height, 10));
    } else {
      A.setHeightAuto();
    }
  }
  if ("minWidth" in B) {
    if (typeof B.minWidth === "string") {
      A.setMinWidthPercent(Number.parseInt(B.minWidth, 10));
    } else {
      A.setMinWidth(B.minWidth ?? 0);
    }
  }
  if ("minHeight" in B) {
    if (typeof B.minHeight === "string") {
      A.setMinHeightPercent(Number.parseInt(B.minHeight, 10));
    } else {
      A.setMinHeight(B.minHeight ?? 0);
    }
  }
}