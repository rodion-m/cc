function ib6(A, B) {
  return {
    ...A,
    message: {
      ...A.message,
      content: [...A.message.content, ...B.message.content]
    }
  };
}