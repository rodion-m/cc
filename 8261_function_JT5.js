function JT5({
  debug: A,
  ideSelection: B,
  toolPermissionContext: Q,
  setToolPermissionContext: Z,
  apiKeyStatus: G,
  commands: Y,
  isLoading: I,
  onQuery: W,
  verbose: J,
  messages: X,
  setToolJSX: F,
  onAutoUpdaterResult: V,
  autoUpdaterResult: K,
  input: H,
  onInputChange: z,
  mode: D,
  onModeChange: C,
  queuedCommands: w,
  setQueuedCommands: L,
  submitCount: N,
  onSubmitCountChange: T,
  setIsLoading: M,
  setUserInputOnProcessing: P,
  setAbortController: _,
  onShowMessageSelector: b,
  notification: j,
  addNotification: l,
  mcpClients: u,
  pastedContents: o,
  setPastedContents: m,
  vimMode: S,
  setVimMode: a,
  ideInstallationStatus: W1,
  showBashesDialog: I1,
  setShowBashesDialog: P1,
  onExit: n1,
  getToolUseContext: Y0
}) {
  let R0 = ZO();
  let [q0, H1] = AG.useState(false);
  let [m1, k1] = AG.useState({
    show: false
  });
  let [I0, F0] = AG.useState("");
  let [H0, A1] = AG.useState(H.length);
  let [G1, F1] = k9();
  let [h1, N1] = AG.useState(false);
  AG.useEffect(() => {
    if (!h1 && H.length > 10000) {
      let V2 = WT5(H, o);
      if (V2) {
        let {
          newInput: p1,
          newPastedContents: q1
        } = V2;
        z(p1);
        m(q1);
        A1(p1.length);
      }
      N1(true);
    }
  }, [H, h1, o, z, m]);
  AG.useEffect(() => {
    if (H === "") {
      N1(false);
    }
  }, [H]);
  let y1 = AG.useMemo(() => {
    let V2 = Object.keys(o).map(Number);
    if (V2.length === 0) {
      return 1;
    }
    return Math.max(...V2) + 1;
  }, [o]);
  let [s1, l1] = AG.useState(false);
  let [B0, $0] = AG.useState(false);
  let [C1, r1] = AG.useState(false);
  let {
    pushToBuffer: f0,
    undo: T0,
    canUndo: r0,
    clearBuffer: MA
  } = PcB({
    maxBufferSize: 50,
    debounceMs: 1000
  });
  let FA = !H && N === 0;
  AG.useEffect(() => {
    if (N > 0 || I0) {
      return;
    }
    Cg1(false).then(V2 => {
      F0(`Try "${ab(V2)}"`);
    });
  }, [D, I0, N]);
  let vA = AG.useCallback(V2 => {
    if (V2 === "?") {
      J1("tengu_help_toggled", {});
      l1(h0 => !h0);
      return;
    }
    l1(false);
    let p1 = V2.length === H.length + 1;
    let q1 = H0 === 0;
    if (p1 && q1 && V2.startsWith("!")) {
      C("bash");
      return;
    }
    if (p1 && q1 && V2.startsWith("#")) {
      C("memory");
      return;
    }
    let Q0 = V2.replaceAll("\t", "    ");
    if (H !== Q0) {
      f0(H, H0, o);
    }
    z(Q0);
  }, [z, C, H, H0, f0, o]);
  let {
    resetHistory: fA,
    onHistoryUp: QB,
    onHistoryDown: Q5
  } = $dB((V2, p1, q1) => {
    vA(V2);
    C(p1);
    m(q1);
  }, H, o, A1);
  let {
    shells: mA
  } = _01();
  let Z2 = mA.filter(V2 => V2.status === "running").length;
  let B2 = 3;
  let F2 = () => {
    if ($6.length <= 1) {
      if (w.length > 0) {
        F8();
        return;
      }
      if (B0) {
        $0(false);
      } else {
        QB();
      }
    }
  };
  let bA = () => {
    if ($6.length <= 1) {
      let V2 = Q5();
      if (V2 && Z2 > 0) {
        $0(true);
        let p1 = V0();
        if (!p1.hasSeenTasksHint) {
          PA({
            ...p1,
            hasSeenTasksHint: true
          });
        }
      } else {
        $0(false);
      }
      return V2;
    }
    return false;
  };
  let [T2, dB] = AG.useState({
    suggestions: [],
    selectedSuggestion: -1,
    commandArgumentHint: undefined
  });
  let x4 = AG.useCallback(async (V2, p1 = false, q1) => {
    if (V2.trim() === "") {
      return;
    }
    let Q0 = T2.suggestions.length > 0 && T2.suggestions.every(T1 => T1.description === "directory");
    if (T2.suggestions.length > 0 && !p1 && !Q0) {
      return;
    }
    if (["exit", "quit", ":q", ":q!", ":wq", ":wq!"].includes(V2.trim())) {
      if (Y.find(b1 => b1.name === "exit")) {
        x4("/exit", true);
      } else {
        XT5();
      }
      return;
    }
    let h0 = V2;
    let d0 = jj2(V2);
    let nA = 0;
    for (let T1 of d0) {
      let b1 = o[T1.id];
      if (b1 && b1.type === "text") {
        h0 = h0.replace(T1.match, b1.content);
        nA++;
      }
    }
    J1("tengu_paste_text", {
      pastedTextCount: nA
    });
    let ZB = (() => {
      return false;
    })();
    if (I && !ZB) {
      if (D !== "prompt") {
        return;
      }
      L(T1 => [...T1, {
        value: h0,
        mode: "prompt"
      }]);
      z("");
      A1(0);
      m({});
      fA();
      MA();
      return;
    }
    if (D === "memory") {
      C("memorySelect");
      return;
    }
    z("");
    A1(0);
    C("prompt");
    m({});
    T(T1 => T1 + 1);
    MA();
    let OQ = await Yg1(h0, D, G1.checkpointing, T1 => {
      F1(b1 => ({
        ...b1,
        checkpointing: T1
      }));
    });
    let q9 = !I || !ZB;
    let A4 = E4();
    if (q9) {
      _(A4);
    }
    let {
      messages: HQ,
      shouldQuery: D4,
      allowedTools: v4,
      skipHistory: K9,
      maxThinkingTokens: GQ,
      model: B4
    } = await QA1({
      input: h0,
      mode: D,
      setIsLoading: M,
      setToolJSX: F,
      context: Y0(X, [], A4, [], undefined, R0),
      pastedContents: o,
      ideSelection: B,
      memoryPath: q1,
      autocheckpoint: OQ,
      messages: X,
      setUserInputOnProcessing: P,
      isAlreadyProcessing: I && ZB
    });
    F(null);
    if (HQ.length) {
      W(HQ, A4, D4, v4 ?? [], B4 ?? R0, GQ);
    } else {
      if (!K9) {
        d_({
          display: V2,
          pastedContents: o
        });
      }
      fA();
      if (!ZB || !I) {
        _(null);
      }
      return;
    }
    for (let T1 of HQ) {
      if (T1.type === "user") {
        let b1 = D === "bash" ? `!${V2}` : D === "memorySelect" ? `#${V2}` : V2;
        d_({
          display: b1,
          pastedContents: o
        });
        fA();
      }
    }
  }, [T2.suggestions, G1.checkpointing, I, D, z, C, m, T, M, MA, _, F, Y0, X, R0, o, B, Y, L, P, F1, fA, W]);
  let {
    suggestions: $6,
    selectedSuggestion: r8,
    commandArgumentHint: EB
  } = edB({
    commands: Y,
    onInputChange: z,
    onSubmit: x4,
    setCursorOffset: A1,
    input: H,
    cursorOffset: H0,
    mode: D,
    setSuggestionsState: dB,
    suggestionsState: T2
  });
  function w6(V2, p1) {
    J1("tengu_paste_image", {});
    C("prompt");
    let q1 = {
      id: y1,
      type: "image",
      content: V2,
      mediaType: p1 || "image/png"
    };
    m(Q0 => ({
      ...Q0,
      [y1]: q1
    }));
    p6(Sj2(q1.id));
  }
  function H3(V2) {
    let p1 = JF(V2).replace(/\r/g, `
`).replaceAll("\t", "    ");
    let q1 = YT1(p1);
    let Q0 = Math.min(D3 - 10, 2);
    if (p1.length > oR1 || q1 > Q0) {
      let h0 = {
        id: y1,
        type: "text",
        content: p1
      };
      m(d0 => ({
        ...d0,
        [y1]: h0
      }));
      p6(fW0(h0.id, q1));
    } else {
      p6(p1);
    }
  }
  function p6(V2) {
    f0(H, H0, o);
    let p1 = H.slice(0, H0) + V2 + H.slice(H0);
    z(p1);
    A1(H0 + V2.length);
  }
  let q6 = YP(() => {}, () => b());
  let F8 = AG.useCallback(() => {
    if (w.length === 0) {
      return;
    }
    let V2 = [...w.map(p1 => p1.value), H].filter(Boolean).join(`
`);
    z(V2);
    C("prompt");
    L(() => []);
    A1(w.map(p1 => p1.value).join(`
`).length + 1 + H0);
  }, [w, z, C, L, H, H0]);
  AG.useEffect(() => {
    if (!I && w[0]) {
      let V2 = w.map(p1 => p1.value).join(`
`);
      L(p1 => p1.filter(q1 => !w.includes(q1)));
      x4(V2, false);
    }
  }, [I, w, x4, L]);
  TcB(u, function (V2) {
    J1("tengu_ext_at_mentioned", {});
    let p1;
    let q1 = ScB.relative(BA(), V2.filePath);
    if (V2.lineStart && V2.lineEnd) {
      p1 = V2.lineStart === V2.lineEnd ? `@${q1}#L${V2.lineStart} ` : `@${q1}#L${V2.lineStart}-${V2.lineEnd} `;
    } else {
      p1 = `@${q1} `;
    }
    let Q0 = H[H0 - 1] ?? " ";
    if (!/\s/.test(Q0)) {
      p1 = ` ${p1}`;
    }
    p6(p1);
  });
  s0((V2, p1) => {
    if (p1.ctrl && V2 === "_") {
      if (r0) {
        let q1 = T0();
        if (q1) {
          z(q1.text);
          A1(q1.cursorOffset);
          m(q1.pastedContents);
        }
      }
      return;
    }
    if (p1.ctrl) {
      V2.toLowerCase();
    }
    if (p1.return && B0) {
      P1(true);
      $0(false);
      return;
    }
    if (H0 === 0 && (p1.escape || p1.backspace || p1.delete)) {
      C("prompt");
      l1(false);
    }
    if (s1 && H === "" && (p1.backspace || p1.delete)) {
      l1(false);
    }
    if (WV.check(V2, p1)) {
      let q1 = QcB(Q);
      J1("tengu_mode_cycle", {
        to: q1
      });
      let Q0 = iF(Q, {
        type: "setMode",
        mode: q1,
        destination: "session"
      });
      Z(Q0);
      if (s1) {
        l1(false);
      }
      return;
    }
    if (p1.escape) {
      if (B0) {
        $0(false);
        return;
      }
      if (w.length > 0) {
        F8();
        return;
      }
      if (X.length > 0 && !H && !I) {
        q6();
      }
    }
    if (p1.return && s1) {
      l1(false);
    }
  });
  let {
    columns: c7,
    rows: D3
  } = CQ();
  let g9 = c7 - 6;
  let N6 = AG.useMemo(() => IX(X), [X]);
  let o8 = AG.useMemo(() => {
    let V2 = H.split(`
`);
    for (let p1 of V2) {
      if (p1.length > g9) {
        return true;
      }
    }
    return V2.length > 1;
  }, [H, g9]);
  if (I1) {
    return R8.createElement(af1, {
      onDone: () => {
        P1(false);
      }
    });
  }
  return R8.createElement(k, {
    flexDirection: "column"
  }, w.length > 0 && R8.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, R8.createElement(k, {
    paddingLeft: 2,
    flexDirection: "column",
    width: c7 - 4
  }, R8.createElement(O, {
    color: "secondaryText",
    wrap: "wrap"
  }, w.map(V2 => V2.value).join(`
`)))), R8.createElement(k, {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    borderColor: D === "bash" ? "bashBorder" : D === "memory" || D === "memorySelect" ? "remember" : "secondaryBorder",
    borderDimColor: D !== "memory",
    borderStyle: "round",
    marginTop: w.length > 0 ? 0 : 1,
    width: "100%"
  }, R8.createElement(k, {
    alignItems: "flex-start",
    alignSelf: "flex-start",
    flexWrap: "nowrap",
    justifyContent: "flex-start",
    width: 3
  }, D === "bash" ? R8.createElement(O, {
    color: "bashBorder",
    dimColor: I
  }, "\xA0!\xA0") : D === "memory" || D === "memorySelect" ? R8.createElement(O, {
    color: "remember",
    dimColor: I
  }, "\xA0#\xA0") : R8.createElement(O, {
    color: I ? "secondaryText" : undefined
  }, "\xA0>\xA0")), R8.createElement(k, {
    paddingRight: 1
  }, (() => {
    let V2 = {
      multiline: true,
      onSubmit: x4,
      onChange: vA,
      value: H,
      onHistoryUp: F2,
      onHistoryDown: bA,
      onHistoryReset: () => fA(),
      placeholder: D === "memory" ? "Add to memory. Try \"Always use descriptive variable names\"" : w.length > 0 && (V0().queuedCommandUpHintCount || 0) < B2 ? "Press up to edit queued messages" : FA ? I0 : undefined,
      onExit: n1,
      onExitMessage: (p1, q1) => k1({
        show: p1,
        key: q1
      }),
      onMessage: (p1, q1) => {
        if (p1 && q1) {
          l({
            text: q1
          }, {
            timeoutMs: 3600000
          });
        } else {
          l({
            text: ""
          }, {
            timeoutMs: 0
          });
        }
      },
      onImagePaste: w6,
      columns: g9,
      disableCursorMovementForUpDownKeys: $6.length > 0,
      cursorOffset: H0,
      onChangeCursorOffset: A1,
      onPaste: H3,
      onIsPastingChange: r1,
      focus: D !== "memorySelect",
      showCursor: D !== "memorySelect",
      argumentHint: EB,
      onUndo: r0 ? () => {
        let p1 = T0();
        if (p1) {
          z(p1.text);
          A1(p1.cursorOffset);
          m(p1.pastedContents);
        }
      } : undefined
    };
    if (HA1()) {
      return R8.createElement(pT0, {
        ...V2,
        initialMode: S,
        onModeChange: a,
        isLoading: I
      });
    } else {
      return R8.createElement(g6, {
        ...V2
      });
    }
  })())), D === "memorySelect" && R8.createElement(Ff1, {
    onSelect: V2 => {
      x4(H, false, V2);
    },
    onCancel: () => {
      C("memory");
    }
  }), R8.createElement(RcB, {
    apiKeyStatus: G,
    debug: A,
    exitMessage: m1,
    vimMode: S,
    mode: D,
    autoUpdaterResult: K,
    isAutoUpdating: q0,
    verbose: J,
    tokenUsage: N6,
    onAutoUpdaterResult: V,
    onChangeIsUpdating: H1,
    suggestions: $6,
    selectedSuggestion: r8,
    notification: j,
    toolPermissionContext: Q,
    helpOpen: s1,
    suppressHint: H.length > 0,
    shellsSelected: B0,
    ideSelection: B,
    mcpClients: u,
    ideInstallationStatus: W1,
    checkpointingState: G1.checkpointing,
    isPasting: C1,
    isInputWrapped: o8,
    messages: X
  }));
}