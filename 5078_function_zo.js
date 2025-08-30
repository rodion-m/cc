async function zo() {
  let A = await qVA();
  return Wa4(A.filter(B => B.messages.length)).map((B, Q) => ({
    ...B,
    value: Q
  }));
}