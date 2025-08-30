(A, B, Q = {}) => {
  if (Q.trim !== false && A.trim() === "") {
    return "";
  }
  let Z = "";
  let G;
  let Y;
  let I = Ot4(A);
  let W = [""];
  for (let [V, K] of A.split(" ").entries()) {
    if (Q.trim !== false) {
      W[W.length - 1] = W.at(-1).trimStart();
    }
    let H = B3(W.at(-1));
    if (V !== 0) {
      if (H >= B && (Q.wordWrap === false || Q.trim === false)) {
        W.push("");
        H = 0;
      }
      if (H > 0 || Q.trim === false) {
        W[W.length - 1] += " ";
        H++;
      }
    }
    if (Q.hard && I[V] > B) {
      let z = B - H;
      let D = 1 + Math.floor((I[V] - z - 1) / B);
      if (Math.floor((I[V] - 1) / B) < D) {
        W.push("");
      }
      KI0(W, K, B);
      continue;
    }
    if (H + I[V] > B && H > 0 && I[V] > 0) {
      if (Q.wordWrap === false && H < B) {
        KI0(W, K, B);
        continue;
      }
      W.push("");
    }
    if (H + I[V] > B && Q.wordWrap === false) {
      KI0(W, K, B);
      continue;
    }
    W[W.length - 1] += K;
  }
  if (Q.trim !== false) {
    W = W.map(V => Rt4(V));
  }
  let J = W.join(`
`);
  let X = [...J];
  let F = 0;
  for (let [V, K] of X.entries()) {
    Z += K;
    if (iO1.has(K)) {
      let {
        groups: z
      } = new RegExp(`(?:\\${QR2}(?<code>\\d+)m|\\${pO1}(?<uri>.*)${HI0})`).exec(J.slice(F)) || {
        groups: {}
      };
      if (z.code !== undefined) {
        let D = Number.parseFloat(z.code);
        G = D === Lt4 ? undefined : D;
      } else if (z.uri !== undefined) {
        Y = z.uri.length === 0 ? undefined : z.uri;
      }
    }
    let H = wZ.codes.get(Number(G));
    if (X[V + 1] === `
`) {
      if (Y) {
        Z += BR2("");
      }
      if (G && H) {
        Z += AR2(H);
      }
    } else if (K === `
`) {
      if (G && H) {
        Z += AR2(G);
      }
      if (Y) {
        Z += BR2(Y);
      }
    }
    F += K.length;
  }
  return Z;
}