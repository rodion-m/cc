function UP5(A, B) {
  return {
    messages: A.messages + B.messages,
    errors: A.errors + B.errors
  };
}