(A, B) => {
  if ("gap" in B) {
    A.setGap(jO1, B.gap ?? 0);
  }
  if ("columnGap" in B) {
    A.setGap(PO1, B.columnGap ?? 0);
  }
  if ("rowGap" in B) {
    A.setGap(SO1, B.rowGap ?? 0);
  }
}