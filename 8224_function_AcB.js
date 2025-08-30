function AcB(A) {
  let [B, Q] = Ab.useState("INSERT");
  let Z = Ab.default.useRef("");
  let G = Ab.default.useRef(null);
  let Y = Ab.default.useRef("");
  let I = Ab.default.useRef("");
  let W = Ab.default.useRef(null);
  let {
    onMessage: J
  } = A;
  let X = WT1(A);
  let F = (b, j) => {
    return b === j && (b === "d" || b === "c");
  };
  let V = (b, j) => {
    switch (b) {
      case "h":
        return j.left();
      case "l":
        return j.right();
      case "j":
        return j.downLogicalLine();
      case "k":
        return j.upLogicalLine();
      case "0":
        return j.startOfLogicalLine();
      case "^":
        return j.firstNonBlankInLogicalLine();
      case "$":
        return j.endOfLogicalLine();
      case "w":
        return j.nextWord();
      case "e":
        return j.endOfWord();
      case "b":
        return j.prevWord();
      case "W":
        return j.nextWORD();
      case "E":
        return j.endOfWORD();
      case "B":
        return j.prevWORD();
      case "gg":
        return j.startOfFirstLine();
      case "G":
        return j.startOfLastLine();
      default:
        return null;
    }
  };
  let K = (b, j, l = 1) => {
    if (F(b, Z.current)) {
      return j.startOfLine();
    }
    let u = j;
    for (let o = 0; o < l; o++) {
      if (!u) {
        break;
      }
      u = V(b, u);
    }
    return u;
  };
  let H = (b, j, l, u = 1) => {
    let o = X.offset;
    let m = b === "change";
    if (F(j, Z.current)) {
      let a = l.startOfLogicalLine();
      if (l.text.indexOf(`
`) === -1) {
        A.onChange("");
        o = 0;
      } else {
        let {
          line: W1
        } = l.getPosition();
        if (b === "delete") {
          let I1 = l.text.split(`
`);
          let P1 = Math.min(u, I1.length - W1);
          I1.splice(W1, P1);
          let n1 = I1.join(`
`);
          A.onChange(n1);
          o = _5.fromText(n1, A.columns, W1 < I1.length ? a.offset : Math.max(0, a.offset - 1)).offset;
        } else if (b === "change") {
          let I1 = l.text.split(`
`);
          for (let P1 = 0; P1 < Math.min(u, I1.length - W1); P1++) {
            I1[W1 + P1] = "";
          }
          A.onChange(I1.join(`
`));
          o = a.offset;
        } else {
          o = a.offset;
        }
      }
      return {
        newOffset: o,
        switchToInsert: m
      };
    }
    let S = K(j, l, u);
    if (!S || l.equals(S)) {
      return {
        newOffset: o,
        switchToInsert: m
      };
    }
    if (b === "move") {
      o = S.offset;
    } else {
      let [a, W1] = l.offset <= S.offset ? [l, S] : [S, l];
      let I1 = W1;
      if (j === "e" && l.offset <= S.offset) {
        I1 = W1.right();
      } else if ((j === "w" || j === "W") && b === "change") {
        I1 = N(l, j, u);
      }
      let P1 = a.modifyText(I1, "");
      A.onChange(P1.text);
      if (b === "change") {
        o = a.offset;
      } else {
        o = P1.offset;
      }
    }
    return {
      newOffset: o,
      switchToInsert: m
    };
  };
  let z = b => {
    if (b !== undefined) {
      X.setOffset(b);
    }
    Q("INSERT");
    A.onModeChange?.("INSERT");
    J?.(true, "-- INSERT MODE --");
    setTimeout(() => J?.(false), 1000);
  };
  let D = () => {
    Q("NORMAL");
    A.onModeChange?.("NORMAL");
    J?.(true, "-- NORMAL MODE --");
    setTimeout(() => J?.(false), 1000);
  };
  let C = b => {
    G.current = b;
  };
  let w = (b, j) => {
    if (j === "below") {
      let u = b.endOfLogicalLine().insert(`
`);
      A.onChange(u.text);
      return u.offset;
    } else {
      let l = b.startOfLogicalLine();
      let u = l.insert(`
`);
      A.onChange(u.text);
      return l.offset;
    }
  };
  let L = (b, j) => {
    let l = b.text[b.offset] ?? "";
    return j.test(l);
  };
  let N = (b, j, l) => {
    let o = j === "w" ? /\w/ : /\S/;
    if (!L(b, o)) {
      return K(j, b, l) || b;
    }
    let m = b;
    while (L(m, o) && !m.isAtEnd()) {
      m = m.right();
    }
    if (l > 1) {
      for (let S = 1; S < l; S++) {
        while (!L(m, o) && !m.isAtEnd()) {
          m = m.right();
        }
        while (L(m, o) && !m.isAtEnd()) {
          m = m.right();
        }
      }
    }
    return m;
  };
  let T = (b, j, l, u, o = 1) => {
    let m = b.text;
    let S = 0;
    if (l === "forward") {
      for (let a = b.offset + 1; a < m.length; a++) {
        if (m[a] === j) {
          S++;
          if (S === o) {
            let W1 = u ? Math.max(b.offset, a - 1) : a;
            return new _5(b.measuredText, W1);
          }
        }
      }
    } else {
      for (let a = b.offset - 1; a >= 0; a--) {
        if (m[a] === j) {
          S++;
          if (S === o) {
            let W1 = u ? Math.min(b.offset, a + 1) : a;
            return new _5(b.measuredText, W1);
          }
        }
      }
    }
    return null;
  };
  let M = b => {
    let j = G.current;
    if (!j) {
      return;
    }
    switch (j.type) {
      case "delete":
        if (j.motion) {
          if (j.motion.length === 2 && "fFtT".includes(j.motion[0])) {
            let l = j.motion[0];
            let u = j.motion[1];
            let o = l === "f" || l === "t" ? "forward" : "backward";
            let m = l === "t" || l === "T";
            let S = T(b, u, o, m, j.count || 1);
            if (S) {
              let a = b.offset <= S.offset;
              let [W1, I1] = a ? [b, S] : [S, b];
              let P1 = I1;
              let n1 = W1;
              if (m) {
                P1 = I1.right();
              } else {
                P1 = I1.right();
              }
              let Y0 = n1.modifyText(P1, "");
              A.onChange(Y0.text);
              X.setOffset(Y0.offset);
            }
          } else {
            let {
              newOffset: l
            } = H("delete", j.motion, b, j.count || 1);
            X.setOffset(l);
          }
        }
        break;
      case "change":
        if (j.motion) {
          if (j.motion.length === 2 && "fFtT".includes(j.motion[0])) {
            let l = j.motion[0];
            let u = j.motion[1];
            let o = l === "f" || l === "t" ? "forward" : "backward";
            let m = l === "t" || l === "T";
            let S = T(b, u, o, m, j.count || 1);
            if (S) {
              let a = b.offset <= S.offset;
              let [W1, I1] = a ? [b, S] : [S, b];
              let P1 = I1;
              let n1 = W1;
              if (m) {
                P1 = I1.right();
              } else {
                P1 = I1.right();
              }
              let Y0 = n1.modifyText(P1, "");
              A.onChange(Y0.text);
              X.setOffset(n1.offset);
              z(n1.offset);
            }
          } else {
            let {
              newOffset: l
            } = H("change", j.motion, b, j.count || 1);
            X.setOffset(l);
            z(l);
          }
        }
        break;
      case "insert":
        if (j.insertedText) {
          let l = b.insert(j.insertedText);
          A.onChange(l.text);
          X.setOffset(l.offset);
        }
        break;
      case "x":
        {
          let l = j.count || 1;
          let u = b;
          for (let o = 0; o < l; o++) {
            if (!u.equals(u.del())) {
              u = u.del();
            }
          }
          A.onChange(u.text);
          X.setOffset(u.offset);
          break;
        }
      case "o":
        {
          let l = w(b, "below");
          z(l);
          break;
        }
      case "O":
        {
          let l = w(b, "above");
          z(l);
          break;
        }
      case "replace":
        break;
      case "r":
        {
          if (j.replacementChar) {
            let l = j.count || 1;
            let u = b;
            for (let o = 0; o < l; o++) {
              u = u.modifyText(u.right(), j.replacementChar);
              if (o < l - 1) {
                u = _5.fromText(u.text, A.columns, u.offset + 1);
              }
            }
            A.onChange(u.text);
            X.setOffset(b.offset);
          }
          break;
        }
    }
  };
  let P = (b = true) => {
    if (!I.current) {
      return 1;
    }
    let j = parseInt(I.current, 10);
    if (isNaN(j)) {
      if (b) {
        I.current = "";
      }
      return 1;
    }
    let l = Math.min(j, pR5);
    if (b) {
      I.current = "";
    }
    return l;
  };
  return {
    ...X,
    onInput: (b, j) => {
      let l = _5.fromText(A.value, A.columns, X.offset);
      if (j.ctrl) {
        X.onInput(b, j);
        return;
      }
      if (j.escape && B === "INSERT") {
        if (Y.current) {
          C({
            type: "insert",
            insertedText: Y.current
          });
          Y.current = "";
        }
        D();
        return;
      }
      if (B === "NORMAL" && W.current) {
        if (W.current === "change" && b === "c" || W.current === "delete" && b === "d") {
          let W1 = W.current;
          let I1 = P();
          let {
            newOffset: P1
          } = H(W1, b, l, I1);
          X.setOffset(P1);
          C({
            type: W1,
            motion: b,
            count: I1
          });
          W.current = null;
          Z.current = "";
          if (W1 === "change") {
            z(P1);
          }
          return;
        }
        if (Z.current && "fFtT".includes(Z.current)) {
          let W1 = Z.current;
          let I1 = P(false);
          let P1 = W1 === "f" || W1 === "t" ? "forward" : "backward";
          let n1 = W1 === "t" || W1 === "T";
          let Y0 = T(l, b, P1, n1, I1 || 1);
          if (Y0) {
            let R0 = W.current;
            let q0 = l.offset <= Y0.offset;
            let [H1, m1] = q0 ? [l, Y0] : [Y0, l];
            let k1 = m1;
            let I0 = H1;
            if (n1) {
              k1 = m1.right();
            } else {
              k1 = m1.right();
            }
            let F0 = I0.modifyText(k1, "");
            A.onChange(F0.text);
            let H0 = R0 === "change" ? I0.offset : F0.offset;
            X.setOffset(H0);
            C({
              type: R0,
              motion: W1 + b,
              count: I1 || 1
            });
            if (R0 === "change") {
              z(H0);
            }
          }
          W.current = null;
          Z.current = "";
          I.current = "";
          return;
        }
        if ("fFtT".includes(b)) {
          Z.current = b;
          return;
        }
        if ("0123456789".includes(b)) {
          I.current += b;
          return;
        }
        let m = W.current;
        let S = P();
        let {
          newOffset: a
        } = H(m, b, l, S);
        X.setOffset(a);
        C({
          type: m,
          motion: b,
          count: S
        });
        W.current = null;
        Z.current = "";
        if (m === "change") {
          z(a);
        }
        return;
      }
      let u = (m, S, a) => {
        let {
          newOffset: W1
        } = H(m, S, l, a || 1);
        X.setOffset(W1);
        if (m !== "move") {
          C({
            type: m,
            motion: S,
            count: a
          });
        }
        if (m === "change") {
          z(W1);
        }
        Z.current = "";
      };
      let o = m => {
        Y.current = "";
        z(m.offset);
      };
      if (B === "NORMAL" && Z.current) {
        let m = Z.current;
        switch (m) {
          case "d":
            if (b === "d") {
              let S = P();
              u("delete", b, S);
              W.current = null;
              return;
            }
            return;
          case "c":
            if (b === "c") {
              let S = P();
              u("change", b, S);
              W.current = null;
              return;
            }
            return;
          case "g":
            if (b === "g") {
              let S = P();
              u("move", "gg", S);
              return;
            }
            break;
          case "r":
            {
              let S = P();
              let a = l;
              for (let W1 = 0; W1 < S; W1++) {
                a = a.modifyText(a.right(), b);
                if (W1 < S - 1) {
                  a = _5.fromText(a.text, A.columns, a.offset + 1);
                }
              }
              A.onChange(a.text);
              X.setOffset(l.offset);
              C({
                type: "r",
                replacementChar: b,
                count: S
              });
              Z.current = "";
              return;
            }
          case "f":
          case "F":
          case "t":
          case "T":
            {
              let S = P();
              let I1 = T(l, b, m === "f" || m === "t" ? "forward" : "backward", m === "t" || m === "T", S);
              if (I1) {
                X.setOffset(I1.offset);
              }
              Z.current = "";
              return;
            }
        }
        Z.current = "";
      }
      if (B === "NORMAL") {
        if ("0123456789".includes(b)) {
          if (b === "0" && I.current === "") {
            let {
              newOffset: m
            } = H("move", "0", l);
            X.setOffset(m);
            return;
          }
          I.current += b;
          return;
        }
        switch (b) {
          case ".":
            {
              M(l);
              return;
            }
          case "u":
            {
              if (A.onUndo) {
                A.onUndo();
              }
              return;
            }
          case "i":
            I.current = "";
            Y.current = "";
            z();
            return;
          case "I":
            {
              I.current = "";
              o(l.startOfLogicalLine());
              return;
            }
          case "a":
            {
              I.current = "";
              o(l.right());
              return;
            }
          case "A":
            {
              I.current = "";
              o(l.endOfLogicalLine());
              return;
            }
          case "o":
            {
              I.current = "";
              let m = w(l, "below");
              C({
                type: "o"
              });
              o(new _5(l.measuredText, m));
              return;
            }
          case "O":
            {
              I.current = "";
              let m = w(l, "above");
              C({
                type: "O"
              });
              o(new _5(l.measuredText, m));
              return;
            }
          case "h":
          case "l":
          case "j":
          case "k":
          case "^":
          case "$":
          case "w":
          case "e":
          case "b":
          case "W":
          case "E":
          case "B":
          case "G":
            {
              let m = P();
              u("move", b, m);
              return;
            }
          case "g":
            {
              Z.current = "g";
              return;
            }
          case "r":
            {
              Z.current = "r";
              return;
            }
          case "f":
          case "F":
          case "t":
          case "T":
            {
              Z.current = b;
              return;
            }
          case "x":
            {
              let m = P();
              let S = l;
              for (let a = 0; a < m; a++) {
                if (!S.equals(S.del())) {
                  S = S.del();
                }
              }
              A.onChange(S.text);
              X.setOffset(S.offset);
              C({
                type: "x",
                count: m
              });
              return;
            }
          case "d":
            Z.current = "d";
            W.current = "delete";
            return;
          case "D":
            {
              let m = P();
              u("delete", "$", m);
              return;
            }
          case "c":
            Z.current = "c";
            W.current = "change";
            return;
          case "C":
            {
              let m = P();
              u("change", "$", m);
              return;
            }
          case "?":
            {
              A.onChange("?");
              return;
            }
        }
      }
      if (j.return) {
        X.onInput(b, j);
        return;
      }
      if (B === "INSERT") {
        if (j.backspace || j.delete) {
          if (Y.current.length > 0) {
            Y.current = Y.current.slice(0, -1);
          }
        } else {
          Y.current += b;
        }
        X.onInput(b, j);
      }
    },
    mode: B,
    setMode: Q
  };
}