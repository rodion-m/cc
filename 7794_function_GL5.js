function GL5(A) {
  let B = 0;
  let Q = 0;
  for (let Z of A) {
    if (typeof Z !== "string") {
      B++;
      Q += Z.content.length;
    }
  }
  return {
    searchCount: B,
    totalResultCount: Q
  };
}