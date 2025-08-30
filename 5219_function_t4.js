(A, B) => {
  if ("margin" in B) {
    A.setMargin(m81, B.margin ?? 0);
  }
  if ("marginX" in B) {
    A.setMargin(g81, B.marginX ?? 0);
  }
  if ("marginY" in B) {
    A.setMargin(u81, B.marginY ?? 0);
  }
  if ("marginLeft" in B) {
    A.setMargin(NO1, B.marginLeft || 0);
  }
  if ("marginRight" in B) {
    A.setMargin(LO1, B.marginRight || 0);
  }
  if ("marginTop" in B) {
    A.setMargin(O_, B.marginTop || 0);
  }
  if ("marginBottom" in B) {
    A.setMargin(R_, B.marginBottom || 0);
  }
}