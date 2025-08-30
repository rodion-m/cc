(A, B) => {
  if ("padding" in B) {
    A.setPadding(m81, B.padding ?? 0);
  }
  if ("paddingX" in B) {
    A.setPadding(g81, B.paddingX ?? 0);
  }
  if ("paddingY" in B) {
    A.setPadding(u81, B.paddingY ?? 0);
  }
  if ("paddingLeft" in B) {
    A.setPadding(vL, B.paddingLeft || 0);
  }
  if ("paddingRight" in B) {
    A.setPadding(bL, B.paddingRight || 0);
  }
  if ("paddingTop" in B) {
    A.setPadding(O_, B.paddingTop || 0);
  }
  if ("paddingBottom" in B) {
    A.setPadding(R_, B.paddingBottom || 0);
  }
}