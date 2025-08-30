async (A, B) => {
  return {
    ...A,
    body: await mQ6(A.body, B)
  };
}