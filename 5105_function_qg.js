function qg(A, B, Q) {
  let Z = rM1();
  if (!Z) {
    return Q;
  }
  let G = Z.client.getExperiment(A);
  if (!G) {
    return Q;
  }
  return G.get(B, Q);
}