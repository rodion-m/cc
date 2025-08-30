async function qVA() {
  let A = await LN().getAllTranscripts();
  let B = LN().summaries;
  return A.map((Q, Z) => {
    let G = Q[Q.length - 1];
    let Y = G ? B.get(G.uuid) : undefined;
    let I = G ? LN().getAllCheckpoints(Q) : undefined;
    return wVA(Q, Z, Y, I);
  }).sort((Q, Z) => {
    return Z.modified.getTime() - Q.modified.getTime();
  });
}