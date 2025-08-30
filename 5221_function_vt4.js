(A, B) => {
  if ("flexGrow" in B) {
    A.setFlexGrow(B.flexGrow ?? 0);
  }
  if ("flexShrink" in B) {
    A.setFlexShrink(typeof B.flexShrink === "number" ? B.flexShrink : 1);
  }
  if ("flexWrap" in B) {
    if (B.flexWrap === "nowrap") {
      A.setFlexWrap(gO1);
    }
    if (B.flexWrap === "wrap") {
      A.setFlexWrap(uO1);
    }
    if (B.flexWrap === "wrap-reverse") {
      A.setFlexWrap(mO1);
    }
  }
  if ("flexDirection" in B) {
    if (B.flexDirection === "row") {
      A.setFlexDirection(RO1);
    }
    if (B.flexDirection === "row-reverse") {
      A.setFlexDirection(TO1);
    }
    if (B.flexDirection === "column") {
      A.setFlexDirection(MO1);
    }
    if (B.flexDirection === "column-reverse") {
      A.setFlexDirection(OO1);
    }
  }
  if ("flexBasis" in B) {
    if (typeof B.flexBasis === "number") {
      A.setFlexBasis(B.flexBasis);
    } else if (typeof B.flexBasis === "string") {
      A.setFlexBasisPercent(Number.parseInt(B.flexBasis, 10));
    } else {
      A.setFlexBasis(Number.NaN);
    }
  }
  if ("alignItems" in B) {
    if (B.alignItems === "stretch" || !B.alignItems) {
      A.setAlignItems(qO1);
    }
    if (B.alignItems === "flex-start") {
      A.setAlignItems(b81);
    }
    if (B.alignItems === "center") {
      A.setAlignItems(f81);
    }
    if (B.alignItems === "flex-end") {
      A.setAlignItems(h81);
    }
  }
  if ("alignSelf" in B) {
    if (B.alignSelf === "auto" || !B.alignSelf) {
      A.setAlignSelf(wO1);
    }
    if (B.alignSelf === "flex-start") {
      A.setAlignSelf(b81);
    }
    if (B.alignSelf === "center") {
      A.setAlignSelf(f81);
    }
    if (B.alignSelf === "flex-end") {
      A.setAlignSelf(h81);
    }
  }
  if ("justifyContent" in B) {
    if (B.justifyContent === "flex-start" || !B.justifyContent) {
      A.setJustifyContent(yO1);
    }
    if (B.justifyContent === "center") {
      A.setJustifyContent(kO1);
    }
    if (B.justifyContent === "flex-end") {
      A.setJustifyContent(_O1);
    }
    if (B.justifyContent === "space-between") {
      A.setJustifyContent(xO1);
    }
    if (B.justifyContent === "space-around") {
      A.setJustifyContent(vO1);
    }
    if (B.justifyContent === "space-evenly") {
      A.setJustifyContent(bO1);
    }
  }
}