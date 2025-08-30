function l40(A, B) {
  let Q = rM1();
  if (!Q) {
    return B;
  }
  let Z = Q.client.getDynamicConfig(A);
  if (!Z || Object.keys(Z.value).length === 0) {
    return B;
  }
  return Z.value;
}