async function eH0(A) {
  let B = [];
  for await (let Q of A) {
    B.push(Q);
  }
  return B;
}