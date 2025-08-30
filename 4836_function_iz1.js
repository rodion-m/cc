async function iz1(A) {
  let B = MVA(A);
  await LN().insertMessageChain(B);
  return B[B.length - 1]?.uuid || null;
}