async function VE(A) {
  let B = [];
  let Q = [];
  for await (let Z of L9B(A)) {
    if (Z.message) {
      B.push(Z.message);
    }
    if (Z.additionalContexts && Z.additionalContexts.length > 0) {
      Q.push(...Z.additionalContexts);
    }
  }
  if (Q.length > 0) {
    let Z = sA({
      content: `<session-start-hook>${Q.join(`

`)}</session-start-hook>`
    });
    B.push(Z);
  }
  return B;
}