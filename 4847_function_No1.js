async function No1(A) {
  let B = new Map();
  let Q = new Map();
  let Z = new Map();
  try {
    let G = await zs1(A);
    for (let Y of G) {
      if (Y.type === "user" || Y.type === "assistant" || Y.type === "attachment" || Y.type === "system") {
        B.set(Y.uuid, Y);
      } else if (Y.type === "summary" && Y.leafUuid) {
        Q.set(Y.leafUuid, Y.summary);
      } else if (Y.type === "checkpoint") {
        let I = Y.id ?? Y.commit;
        if (I) {
          Z.set(I, Y);
        }
      }
    }
  } catch {}
  return {
    messages: B,
    summaries: Q,
    checkpoints: Z
  };
}