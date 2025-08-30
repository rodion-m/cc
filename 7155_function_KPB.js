function KPB(A, B) {
  try {
    NN(B, JSON.stringify(A, null, 2));
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
  }
}