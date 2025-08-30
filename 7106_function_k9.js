function k9() {
  let A = WX.useContext(_9B);
  if (!A.__IS_INITIALIZED__) {
    throw new ReferenceError("useAppState cannot be called outside of an <AppStateProvider />");
  }
  return A;
}