A => {
  if (!A?.parentNode) {
    return;
  }
  return A.yogaNode ?? XR2(A.parentNode);
}