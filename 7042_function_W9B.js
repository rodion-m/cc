function W9B(A, B) {
  if (A.type !== "user") {
    return true;
  }
  if (A.isMeta) {
    return false;
  }
  if (A.isVisibleInTranscriptOnly && !B) {
    return false;
  }
  return true;
}