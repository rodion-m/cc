async function RuB(A) {
  if (A.source === "built-in") {
    throw new Error("Cannot delete built-in agents");
  }
  let B = M1();
  let Q = lh1(A);
  if (B.existsSync(Q)) {
    B.unlinkSync(Q);
  }
}