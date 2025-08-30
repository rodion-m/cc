async (A, B) => {
  let Q = {
    ...A,
    body: await C31(A.body, B)
  };
  return VK6(Q, B);
}