function WT1({
  value: A,
  onChange: B,
  onSubmit: Q,
  onExit: Z,
  onExitMessage: G,
  onMessage: Y,
  onHistoryUp: I,
  onHistoryDown: W,
  onHistoryReset: J,
  mask: X = "",
  multiline: F = false,
  cursorChar: V,
  invert: K,
  columns: H,
  onImagePaste: z,
  disableCursorMovementForUpDownKeys: D = false,
  externalOffset: C,
  onOffsetChange: w,
  inputFilter: L
}) {
  let N = C;
  let T = w;
  let M = _5.fromText(A, H, N);
  let [P, _] = xj2.useState(null);
  function b() {
    if (!P) {
      return;
    }
    clearTimeout(P);
    _(null);
    Y?.(false);
  }
  let j = YP(q0 => {
    b();
    G?.(q0, "Ctrl-C");
  }, () => Z?.(), () => {
    if (A) {
      B("");
      J?.();
    }
  });
  let l = YP(q0 => {
    b();
    Y?.(!!A && q0, "Press Escape again to clear");
  }, () => {
    if (A) {
      B("");
    }
  });
  function u() {
    if (A.trim() !== "") {
      d_(A);
      J?.();
    }
    return _5.fromText("", H, 0);
  }
  let o = YP(q0 => {
    if (A !== "") {
      return;
    }
    G?.(q0, "Ctrl-D");
  }, () => {
    if (A !== "") {
      return;
    }
    Z?.();
  });
  function m() {
    b();
    if (M.text === "") {
      o();
      return M;
    }
    return M.del();
  }
  function S() {
    if (!z) {
      return;
    }
    tR1().then(q0 => {
      if (q0) {
        z(q0.base64, q0.mediaType);
      } else {
        let H1 = `No image found in clipboard. Use ${Nu.displayText} to paste images.`;
        Y?.(true, H1);
        b();
        _(setTimeout(() => {
          Y?.(false);
        }, 4000));
      }
    });
  }
  let a = _j2([["a", () => M.startOfLine()], ["b", () => M.left()], ["c", j], ["d", m], ["e", () => M.endOfLine()], ["f", () => M.right()], ["h", () => M.backspace()], ["k", () => M.deleteToLineEnd()], ["l", () => u()], ["n", () => n1()], ["p", () => P1()], ["u", () => M.deleteToLineStart()], ["w", () => M.deleteWordBefore()]]);
  let W1 = _j2([["b", () => M.prevWord()], ["f", () => M.nextWord()], ["d", () => M.deleteWordAfter()]]);
  function I1(q0) {
    if (F && M.offset > 0 && M.text[M.offset - 1] === "\\") {
      Tj2();
      return M.backspace().insert(`
`);
    }
    if (q0.meta) {
      return M.insert(`
`);
    }
    Q?.(A);
  }
  function P1() {
    if (D) {
      I?.();
      return M;
    }
    let q0 = M.up();
    if (!q0.equals(M)) {
      return q0;
    }
    if (F) {
      let H1 = M.upLogicalLine();
      if (!H1.equals(M)) {
        return H1;
      }
    }
    I?.();
    return M;
  }
  function n1() {
    if (D) {
      W?.();
      return M;
    }
    let q0 = M.down();
    if (!q0.equals(M)) {
      return q0;
    }
    if (F) {
      let H1 = M.downLogicalLine();
      if (!H1.equals(M)) {
        return H1;
      }
    }
    W?.();
    return M;
  }
  function Y0(q0) {
    switch (true) {
      case q0.escape:
        return l;
      case q0.leftArrow && (q0.ctrl || q0.meta || q0.fn):
        return () => M.prevWord();
      case q0.rightArrow && (q0.ctrl || q0.meta || q0.fn):
        return () => M.nextWord();
      case q0.backspace:
        if (q0.meta) {
          return () => M.deleteWordBefore();
        } else {
          return () => M.backspace();
        }
      case q0.delete:
        if (q0.meta) {
          return () => M.deleteToLineEnd();
        } else {
          return () => M.del();
        }
      case q0.ctrl:
        return a;
      case q0.home:
        return () => M.startOfLine();
      case q0.end:
        return () => M.endOfLine();
      case q0.pageDown:
        return () => M.endOfLine();
      case q0.pageUp:
        return () => M.startOfLine();
      case q0.meta:
        return W1;
      case q0.return:
        return () => I1(q0);
      case q0.tab:
        return () => M;
      case q0.upArrow:
        return P1;
      case q0.downArrow:
        return n1;
      case q0.leftArrow:
        return () => M.left();
      case q0.rightArrow:
        return () => M.right();
      default:
        return function (H1) {
          switch (true) {
            case H1 === "[H" || H1 === "[1~":
              return M.startOfLine();
            case H1 === "[F" || H1 === "[4~":
              return M.endOfLine();
            default:
              if (M.isAtStart() && (H1 === "!" || H1 === "#")) {
                return M.insert(JF(H1).replace(/\r/g, `
`)).left();
              }
              return M.insert(JF(H1).replace(/\r/g, `
`));
          }
        };
    }
  }
  function R0(q0, H1) {
    if (Nu.check(q0, H1) && z) {
      S();
      return;
    }
    let m1 = L ? L(q0, H1) : q0;
    if (m1 === "" && q0 !== "") {
      return;
    }
    if (!H1.backspace && !H1.delete && q0.includes("")) {
      let I0 = (q0.match(/\x7f/g) || []).length;
      let F0 = M;
      for (let H0 = 0; H0 < I0; H0++) {
        F0 = F0.backspace();
      }
      if (!M.equals(F0)) {
        if (M.text !== F0.text) {
          B(F0.text);
        }
        T(F0.offset);
      }
      return;
    }
    let k1 = Y0(H1)(m1);
    if (k1) {
      if (!M.equals(k1)) {
        if (M.text !== k1.text) {
          B(k1.text);
        }
        T(k1.offset);
      }
    }
  }
  return {
    onInput: R0,
    renderedValue: M.render(V, X, K),
    offset: N,
    setOffset: T
  };
}