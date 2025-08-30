renderToolUseMessage(A, {
    verbose: B
  }) {
    let {
      command: Q
    } = A;
    if (!Q) {
      return null;
    }
    let Z = Q;
    if (Q.includes(`"$(cat <<'EOF'`)) {
      let G = Q.match(/^(.*?)"?\$\(cat <<'EOF'\n([\s\S]*?)\n\s*EOF\n\s*\)"(.*)$/);
      if (G && G[1] && G[2]) {
        let Y = G[1];
        let I = G[2];
        let W = G[3] || "";
        Z = `${Y.trim()} "${I.trim()}"${W.trim()}`;
      }
    }
    if (!B) {
      let G = Z.split(`
`);
      let Y = G.length > m1B;
      let I = Z.length > Hz0;
      if (Y || I) {
        let W = Z;
        if (Y) {
          W = G.slice(0, m1B).join(`
`);
        }
        if (W.length > Hz0) {
          W = W.slice(0, Hz0);
        }
        return g3.createElement(O, null, W.trim(), "…");
      }
    }
    return Z;
  }