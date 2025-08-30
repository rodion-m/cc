function QS6(A) {
  let B = AS6(A);
  let Q = A.outputs?.flatMap(BS6);
  return [B, ...(Q ?? [])];
}