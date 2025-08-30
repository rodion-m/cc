function h1B(A, B, Q, Z) {
  let Y = tS6(A)(B, Q, Z);
  return {
    isError: Y.isError,
    message: Y.message
  };
}