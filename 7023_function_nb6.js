function nb6(A, B) {
  let Q = D_1(A.message.content);
  let Z = D_1(B.message.content);
  return {
    ...A,
    message: {
      ...A.message,
      content: [...Q, ...Z]
    }
  };
}