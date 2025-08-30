async function cv6(A, B, Q) {
  for (let Z = 0; Z < A.length; Z += B) {
    let G = A.slice(Z, Z + B);
    await Promise.all(G.map(Q));
  }
}