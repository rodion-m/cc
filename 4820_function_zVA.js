function zVA(A) {
  let B = S$(pi);
  let Q = ii(B, `${A}.jsonl`);
  let Z = M1();
  try {
    Z.statSync(Q);
    return true;
  } catch {
    return false;
  }
}