async function I1B(A, B) {
  if (!A) {
    return 0;
  }
  return vP([{
    role: "user",
    content: A
  }], [], B);
}