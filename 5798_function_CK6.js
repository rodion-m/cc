async (A, B) => {
  let Q = {
    ...A,
    body: await C31(A.body, B)
  };
  return KK6(Q, B);
}