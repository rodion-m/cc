function $V(A, B, Q = 0, Z = null, G = null) {
  switch (A.type) {
    case "blockquote":
      return o1.dim.italic((A.tokens ?? []).map(Y => $V(Y, B)).join(""));
    case "code":
      if (A.lang && zZ1.supportsLanguage(A.lang)) {
        return zZ1.highlight(A.text, {
          language: A.lang
        }) + EV;
      } else {
        w1(new Error(`Language not supported while highlighting code, falling back to markdown: ${A.lang}`));
        return zZ1.highlight(A.text, {
          language: "markdown"
        }) + EV;
      }
    case "codespan":
      return eB("permission", B)(A.text);
    case "em":
      return o1.italic((A.tokens ?? []).map(Y => $V(Y, B)).join(""));
    case "strong":
      return o1.bold((A.tokens ?? []).map(Y => $V(Y, B)).join(""));
    case "del":
      return o1.strikethrough((A.tokens ?? []).map(Y => $V(Y, B)).join(""));
    case "heading":
      switch (A.depth) {
        case 1:
          return o1.bold.italic.underline((A.tokens ?? []).map(Y => $V(Y, B)).join("")) + EV + EV;
        case 2:
          return o1.bold((A.tokens ?? []).map(Y => $V(Y, B)).join("")) + EV + EV;
        default:
          return o1.bold.dim((A.tokens ?? []).map(Y => $V(Y, B)).join("")) + EV + EV;
      }
    case "hr":
      return "---";
    case "image":
      return A.href;
    case "link":
      {
        if (A.href.startsWith("mailto:")) {
          return A.href.replace(/^mailto:/, "");
        }
        return eB("permission", B)(A.href);
      }
    case "list":
      return A.items.map((Y, I) => $V(Y, B, Q, A.ordered ? A.start + I : null, A)).join("");
    case "list_item":
      return (A.tokens ?? []).map(Y => `${"  ".repeat(Q)}${$V(Y, B, Q + 1, Z, A)}`).join("");
    case "paragraph":
      return (A.tokens ?? []).map(Y => $V(Y, B)).join("") + EV;
    case "space":
      return EV;
    case "text":
      if (G?.type === "list_item") {
        return `${Z === null ? "-" : aP6(Q, Z) + "."} ${A.tokens ? A.tokens.map(Y => $V(Y, B, Q, Z, A)).join("") : A.text}${EV}`;
      } else {
        return A.text;
      }
    case "table":
      {
        let I = function (X) {
          return JF(X?.map(F => $V(F, B)).join("") ?? "");
        };
        let Y = A;
        let W = Y.header.map((X, F) => {
          let V = I(X.tokens).length;
          for (let K of Y.rows) {
            let H = I(K[F]?.tokens).length;
            V = Math.max(V, H);
          }
          return Math.max(V, 3);
        });
        let J = "| ";
        Y.header.forEach((X, F) => {
          let V = X.tokens?.map(C => $V(C, B)).join("") ?? "";
          let K = I(X.tokens);
          let H = W[F];
          let z = Y.align?.[F];
          let D;
          if (z === "center") {
            let C = H - K.length;
            let w = Math.floor(C / 2);
            let L = C - w;
            D = " ".repeat(w) + V + " ".repeat(L);
          } else if (z === "right") {
            let C = H - K.length;
            D = " ".repeat(C) + V;
          } else {
            D = V + " ".repeat(H - K.length);
          }
          J += D + " | ";
        });
        J = J.trimEnd() + EV;
        J += "|";
        W.forEach(X => {
          let F = "-".repeat(X + 2);
          J += F + "|";
        });
        J += EV;
        Y.rows.forEach(X => {
          J += "| ";
          X.forEach((F, V) => {
            let K = F.tokens?.map(w => $V(w, B)).join("") ?? "";
            let H = I(F.tokens);
            let z = W[V];
            let D = Y.align?.[V];
            let C;
            if (D === "center") {
              let w = z - H.length;
              let L = Math.floor(w / 2);
              let N = w - L;
              C = " ".repeat(L) + K + " ".repeat(N);
            } else if (D === "right") {
              let w = z - H.length;
              C = " ".repeat(w) + K;
            } else {
              C = K + " ".repeat(z - H.length);
            }
            J += C + " | ";
          });
          J = J.trimEnd() + EV;
        });
        return J + EV;
      }
  }
  return "";
}