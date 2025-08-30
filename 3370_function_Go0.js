({
  env: A = KK1.env,
  ...B
} = {}) => {
  A = {
    ...A
  };
  let Q = VK1({
    env: A
  });
  B.path = A[Q];
  A[Q] = _vQ(B);
  return A;
}