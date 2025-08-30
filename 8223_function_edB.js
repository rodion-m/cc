function edB({
  commands: A,
  onInputChange: B,
  onSubmit: Q,
  setCursorOffset: Z,
  input: G,
  cursorOffset: Y,
  mode: I,
  setSuggestionsState: W,
  suggestionsState: {
    suggestions: J,
    selectedSuggestion: X,
    commandArgumentHint: F
  }
}) {
  let [V, K] = Wq.useState("none");
  let [H, z] = Wq.useState(undefined);
  let [D] = k9();
  let C = Wq.useCallback(() => {
    W(() => ({
      commandArgumentHint: undefined,
      suggestions: [],
      selectedSuggestion: -1
    }));
    K("none");
    z(undefined);
  }, [W]);
  let w = Wq.useCallback(async (P, _ = false) => {
    let b = await cT0(P, D.mcp.resources, _);
    if (b.length === 0) {
      C();
      return;
    }
    W(() => ({
      commandArgumentHint: undefined,
      suggestions: b,
      selectedSuggestion: b.length > 0 ? 0 : -1
    }));
    K(b.length > 0 ? "file" : "none");
    z(undefined);
  }, [D.mcp.resources, C, W]);
  let L = ao(w, 200);
  let N = Wq.useCallback(async (P, _ = Y) => {
    let b = P.substring(0, _).match(/(^|\s)@([a-zA-Z0-9_\-./\\]*|"[^"]*"?)$/);
    let j = _ === P.length && _ > 0 && P.length > 0 && P[_ - 1] === " ";
    if (I === "prompt" && KA1(P) && _ > 0) {
      let l = cR5(P);
      if (l && l.commandName === "add-dir" && l.args) {
        let {
          args: u
        } = l;
        if (u.match(/\s+$/)) {
          C();
          return;
        }
        let o = await ldB(u);
        if (o.length > 0) {
          W(() => ({
            suggestions: o,
            selectedSuggestion: 0,
            commandArgumentHint: undefined
          }));
          K("directory");
          return;
        }
        C();
        return;
      }
    }
    if (I === "prompt" && KA1(P) && _ > 0 && !lR5(j, P)) {
      let l = udB(P, A);
      let u = undefined;
      if (P.length > 1) {
        let o = P.endsWith(" ") ? P.slice(1, -1) : P.slice(1);
        let m = A.find(S => S.userFacingName() === o && S.argumentHint);
        if (m?.argumentHint) {
          u = m.argumentHint;
        }
      }
      W(() => ({
        commandArgumentHint: u,
        suggestions: l,
        selectedSuggestion: l.length > 0 ? 0 : -1
      }));
      K(l.length > 0 ? "command" : "none");
      if (l.length > 0) {
        let o = Math.max(...l.map(m => m.displayText.length));
        z(o + 5);
      }
      return;
    }
    if (V === "command") {
      C();
    }
    if (b) {
      let l = KW1(P, _, true);
      if (l && l.token.startsWith("@")) {
        let u = tdB(l);
        L(u, true);
        return;
      }
    }
    if (V === "file") {
      let l = KW1(P, _, true);
      if (l) {
        let u = tdB(l);
        L(u, false);
      } else {
        C();
      }
    }
  }, [Y, V, A, W, C, L, I]);
  Wq.useEffect(() => {
    N(G);
  }, [G, N]);
  let T = Wq.useCallback(async () => {
    if (J.length > 0) {
      let P = X === -1 ? 0 : X;
      if (V === "command" && P < J.length) {
        let _ = J[P];
        if (_) {
          hT0(_, false, A, B, Z, Q);
          C();
        }
      } else if (V === "directory" && J.length > 0) {
        let _ = J[P];
        if (_) {
          let b = G.indexOf(" ");
          let l = G.slice(0, b + 1) + _.id + "/";
          B(l);
          Z(l.length);
          W(u => ({
            ...u,
            commandArgumentHint: undefined
          }));
          N(l, l.length);
        }
      } else if (V === "file" && J.length > 0) {
        let _ = KW1(G, Y, true);
        if (!_) {
          C();
          return;
        }
        let b = ndB(J);
        let j = _.token.startsWith("@");
        let l;
        if (_.isQuoted) {
          l = _.token.slice(2).replace(/"$/, "").length;
        } else if (j) {
          l = _.token.length - 1;
        } else {
          l = _.token.length;
        }
        if (b.length > l) {
          let u = lT0({
            displayText: b,
            mode: I,
            hasAtPrefix: j,
            needsQuotes: false,
            isQuoted: _.isQuoted,
            isComplete: false
          });
          Ng1(u, G, _.token, _.startPos, B, Z);
          N(G.replace(_.token, u), Y);
        } else if (P < J.length) {
          let u = J[P];
          if (u) {
            let o = u.displayText.includes(" ");
            let m = lT0({
              displayText: u.displayText,
              mode: I,
              hasAtPrefix: j,
              needsQuotes: o,
              isQuoted: _.isQuoted,
              isComplete: true
            });
            Ng1(m, G, _.token, _.startPos, B, Z);
            C();
          }
        }
      }
    } else if (G.trim() !== "") {
      let P = KW1(G, Y, true);
      if (P) {
        let _ = P.token.startsWith("@");
        let b = _ ? P.token.substring(1) : P.token;
        let j = await cT0(b, D.mcp.resources, _);
        if (j.length > 0) {
          W(() => ({
            commandArgumentHint: undefined,
            suggestions: j,
            selectedSuggestion: 0
          }));
          K("file");
          z(undefined);
        }
      }
    }
  }, [J, X, G, V, A, I, B, Z, Q, C, Y, N, D.mcp.resources, W]);
  let M = Wq.useCallback(() => {
    if (X < 0 || J.length === 0) {
      return;
    }
    if (V === "command" && X < J.length) {
      let P = J[X];
      if (P) {
        hT0(P, true, A, B, Z, Q);
        C();
      }
    } else if (V === "file" && X < J.length) {
      let P = KW1(G, Y, true);
      if (P) {
        let _ = J[X];
        if (_) {
          let b = P.token.startsWith("@");
          let j = _.displayText.includes(" ");
          let l = lT0({
            displayText: _.displayText,
            mode: I,
            hasAtPrefix: b,
            needsQuotes: j,
            isQuoted: P.isQuoted,
            isComplete: true
          });
          Ng1(l, G, P.token, P.startPos, B, Z);
          C();
        }
      }
    }
  }, [J, X, V, A, G, Y, I, B, Z, Q, C]);
  s0((P, _) => {
    if (_.tab && !_.shift) {
      T();
      return;
    }
    if (J.length === 0) {
      return;
    }
    if (_.downArrow || _.ctrl && P === "n") {
      W(b => ({
        ...b,
        selectedSuggestion: b.selectedSuggestion >= J.length - 1 ? 0 : b.selectedSuggestion + 1
      }));
      return;
    }
    if (_.upArrow || _.ctrl && P === "p") {
      W(b => ({
        ...b,
        selectedSuggestion: b.selectedSuggestion <= 0 ? J.length - 1 : b.selectedSuggestion - 1
      }));
      return;
    }
    if (_.return) {
      M();
    }
    if (_.escape) {
      C();
    }
  });
  return {
    suggestions: J,
    selectedSuggestion: X,
    suggestionType: V,
    maxColumnWidth: H,
    commandArgumentHint: F
  };
}