function yX5(A, B) {
  let Q = new Set();
  let G = new UV().lex(A);
  function Y(I) {
    for (let W of I) {
      if (W.type === "code" || W.type === "codespan") {
        continue;
      }
      if (W.type === "text") {
        let J = W.text || "";
        let X = /(?:^|\s)@((?:[^\s\\]|\\ )+)/g;
        let F;
        while ((F = X.exec(J)) !== null) {
          let V = F[1];
          if (!V) {
            continue;
          }
          V = V.replace(/\\ /g, " ");
          if (V) {
            if (V.startsWith("./") || V.startsWith("~/") || V.startsWith("/") && V !== "/" || !V.startsWith("@") && !V.match(/^[#%^&*()]+/) && V.match(/^[a-zA-Z0-9._-]/)) {
              let H = ez1(V, B);
              Q.add(H);
            }
          }
        }
      }
      if (W.tokens) {
        Y(W.tokens);
      }
      if (W.items) {
        Y(W.items);
      }
    }
  }
  Y(G);
  return [...Q];
}