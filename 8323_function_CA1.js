function CA1({
  commands: A,
  debug: B,
  initialPrompt: Q,
  initialTools: Z,
  initialMessages: G,
  initialCheckpoints: Y,
  mcpClients: I,
  dynamicMcpConfig: W,
  autoConnectIdeFlag: J,
  strictMcpConfig: X = false,
  agentDefinitions: F,
  appendSystemPrompt: V
}) {
  let [K, H] = k9();
  let {
    todoFeatureEnabled: z,
    toolPermissionContext: D,
    verbose: C,
    mainLoopModel: w,
    maxRateLimitFallbackActive: L,
    mcp: N,
    plugins: T,
    rateLimitResetsAt: M
  } = K;
  let P = ZO();
  let _ = he();
  let b = YB.useMemo(() => Gq(D, z), [D, z]);
  let [j, l] = YB.useState(W);
  let u = YB.useCallback(yA => {
    l(yA);
  }, [l]);
  let [o, m] = YB.useState("prompt");
  let [S, a] = YB.useState(1);
  let [W1, I1] = YB.useState(false);
  let {
    notification: P1,
    addNotification: n1
  } = TmB();
  let Y0 = Lb1();
  YB.useEffect(() => {
    if (Y0.length > 0) {
      n1({
        text: "Found invalid settings files. They will be ignored. Run /doctor for details."
      });
    }
  }, [Y0, n1]);
  let R0 = hcB(I, N.clients);
  let q0 = YB.useMemo(() => {
    return [...b, ...Z];
  }, [b, Z]);
  ucB();
  let H1 = oh1(q0, N.tools);
  let m1 = oT0(A, T.commands);
  let k1 = oT0(m1, N.commands);
  let [I0, F0] = YB.useState(undefined);
  lmB(N.clients);
  dcB(N.clients, F0);
  let [H0, A1] = YB.useState("responding");
  let [G1, F1] = YB.useState([]);
  let [h1, N1] = YB.useState(null);
  let [y1, s1] = YB.useState(false);
  let [l1, B0] = YB.useState(undefined);
  let $0 = YB.useRef(null);
  let [C1, r1] = YB.useState(null);
  let [f0, T0] = YB.useState(null);
  let [r0, MA] = YB.useState([]);
  let [FA, vA] = YB.useState(G ?? []);
  let [fA, QB] = YB.useState([]);
  let [Q5, mA] = YB.useState(false);
  let [Z2, B2] = YB.useState("");
  let [F2, bA] = YB.useState("prompt");
  let {
    queuedCommands: T2,
    queuedCommandsRef: dB,
    setQueuedCommands: x4
  } = icB();
  let [$6, r8] = YB.useState({});
  let [EB, w6] = YB.useState(0);
  let [H3, p6] = YB.useState(0);
  let [q6, F8] = YB.useState(null);
  let [z3, c7] = YB.useState(null);
  let [D3, g9] = YB.useState(null);
  let [N6, o8] = YB.useState(false);
  let [V2, p1] = YB.useState(false);
  let [q1, Q0] = YB.useState(qW1());
  let [h0, d0] = YB.useState(V0().hasAcknowledgedCostThreshold);
  let [nA, ZB] = YB.useState(new Set());
  let [OQ, q9] = YB.useState("INSERT");
  let [A4, HQ] = YB.useState(false);
  let [D4, v4] = YB.useState(null);
  let [K9, GQ] = YB.useState(null);
  let [B4, T1] = YB.useState(false);
  let b1 = YB.useRef(false);
  let w0 = YB.useRef(new Set());
  let _0 = YB.useCallback((yA, WB, aQ) => {
    J1("tengu_query_overlap", {
      method: yA,
      type: WB,
      caller: aQ
    });
  }, []);
  let U0 = YB.useCallback((yA, WB) => {
    if (WB) {
      _0("start_query", "query_already_running", yA);
    }
  }, [_0]);
  let g0 = YB.useCallback((yA, WB, aQ) => {
    if (!aQ) {
      if (yA && yA !== null) {
        if (w0.current.has(yA)) {
          w0.current.delete(yA);
        } else {
          _0("endQuery", "no_query_running", WB);
        }
      } else {
        _0("endQuery", "no_query_running_no_query_provided", WB);
      }
    } else if (yA === null || yA === undefined) {
      _0("endQuery", "query_already_running_force_end", WB);
      w0.current.add(aQ);
    } else if (yA !== aQ) {
      _0("endQuery", "query_already_running_mismatch", WB);
    } else {
      _0("endQuery", "normal_query_end", WB);
    }
  }, [_0]);
  let VA = YB.useCallback(yA => {
    let WB = qW1();
    U0(yA, $0.current);
    $0.current = WB;
    s1(true);
    return WB;
  }, [U0]);
  let o0 = YB.useCallback((yA, WB) => {
    let aQ = $0.current;
    g0(yA, WB, aQ);
    if (!aQ) {
      if (!yA) {
        s1(false);
      }
      return false;
    }
    if (yA && yA !== aQ) {
      return false;
    }
    $0.current = null;
    s1(false);
    return true;
  }, [g0]);
  let YA = YB.useCallback((yA, WB = "unknown") => {
    o0(yA, WB);
    B0(undefined);
    p6(0);
    F1([]);
    F8(null);
    c7(null);
    g9(null);
  }, [o0]);
  let t0 = (!f0 || f0.showSpinner === true) && r0.length === 0 && y1;
  let HA = acB(FA, y1);
  pcB({
    autoConnectIdeFlag: J,
    ideToInstallExtension: D4,
    setDynamicMcpConfig: l,
    setShowIdeOnboarding: T1,
    setIDEInstallationState: GQ
  });
  umB(Y, K.checkpointing, yA => H(WB => ({
    ...WB,
    checkpointing: yA
  })));
  YB.useEffect(() => {
    if (M !== _.resetsAt) {
      H(yA => ({
        ...yA,
        rateLimitResetsAt: _.resetsAt
      }));
    }
    sQB(L, M, _, yA => H(WB => ({
      ...WB,
      maxRateLimitFallbackActive: yA
    })));
    if (L && w === null) {
      n1({
        text: `Claude Opus limit reached, now using ${zT(gk())}`
      });
    }
  }, [n1, L, w, M, _, H]);
  let [$B, O2] = YB.useState(false);
  YB.useEffect(() => {
    if (_.isUsingOverage && !$B) {
      let yA = GI();
      let WB = yA === "team" || yA === "enterprise";
      let aQ = "Now using extra usage";
      let cQ = _.resetsAt ? DC(_.resetsAt, true) : undefined;
      if (_.rateLimitType === "five_hour") {
        aQ = WB ? `5-hour limit ${cQ ? `resets ${cQ}` : "reached"} ∙ continuing with extra usage` : "5-hour limit reached, now using extra usage";
      } else if (_.rateLimitType === "seven_day") {
        aQ = WB ? `Weekly limit ${cQ ? `resets ${cQ}` : "reached"} ∙ continuing with extra usage` : "Weekly limit reached, now using extra usage";
      } else if (_.rateLimitType === "seven_day_opus") {
        if (!t61()) {
          aQ = WB ? `Opus limit ${cQ ? `resets ${cQ}` : "reached"} ∙ continuing with extra usage` : "Opus weekly limit reached, now using extra usage";
        } else {
          return;
        }
      }
      n1({
        text: aQ
      });
      O2(true);
    } else if (!_.isUsingOverage && $B) {
      O2(false);
    }
  }, [_, $B, n1]);
  let P2 = YB.useCallback(yA => {
    QB(yA);
    G3();
    Q0(qW1());
  }, []);
  let U1 = YB.useCallback(async (yA, WB) => {
    let aQ = tT0(WB.messages, H1);
    let cQ = await VE("resume");
    aQ.push(...cQ);
    Xb1(WB);
    YA(undefined, "resume");
    N1(null);
    await G3();
    Q0(yA);
    vA(() => aQ);
    T0(null);
    B2("");
    QB([]);
  }, [H1, YA]);
  let A0 = i2();
  let u1 = YB.useMemo(() => Dv(i2()), []);
  let D0 = YB.useRef((() => {
    let yA = eu(OT5);
    yA.set(u1, {
      content: JSON.stringify(K.todos[A0] || []),
      timestamp: 0
    });
    return yA;
  })());
  let {
    status: O0,
    reverify: N0
  } = _cB();
  function QA() {
    YA(null, "onCancel-ESC");
    if (r0[0]) {
      r0[0].onAbort();
      MA([]);
    } else {
      h1?.abort();
    }
  }
  let UA = YB.useCallback(() => {
    if (T2.length === 0) {
      return;
    }
    B2([...T2.map(yA => yA.value), Z2].filter(Boolean).join(`
`));
    bA("prompt");
    x4(() => []);
  }, [T2, B2, bA, x4, Z2]);
  xcB(MA, QA, N6 || A4, T2, o, h1?.signal, UA, OQ, f0?.isLocalJSXCommand);
  YB.useEffect(() => {
    if (ZC() >= 5 && !V2 && !h0) {
      J1("tengu_cost_threshold_reached", {});
      if (nM1()) {
        p1(true);
      }
    }
  }, [FA, V2, h0]);
  let JA = YB.useCallback(yA => {
    H(WB => ({
      ...WB,
      toolPermissionContext: yA
    }));
  }, [H]);
  let OA = bcB(MA, JA);
  let [cA] = pB();
  let G2 = YB.useCallback((yA, WB, aQ, cQ, sQ, L6) => {
    return {
      abortController: aQ,
      options: {
        commands: k1,
        tools: H1,
        debug: B,
        verbose: C,
        mainLoopModel: L6,
        maxThinkingTokens: av(WB, sQ),
        mcpClients: R0,
        mcpResources: N.resources,
        ideInstallationStatus: K9,
        isNonInteractiveSession: false,
        dynamicMcpConfig: j,
        theme: cA
      },
      getToolPermissionContext() {
        if (!cQ.length) {
          return Nv;
        }
        return {
          ...Nv,
          alwaysAllowRules: {
            ...Nv.alwaysAllowRules,
            command: cQ
          }
        };
      },
      getQueuedCommands() {
        return dB.current;
      },
      removeQueuedCommands(M6) {
        x4(P8 => P8.filter(QG => !M6.includes(QG)));
      },
      messages: yA,
      setMessages: vA,
      setMessageHistory: P2,
      setTodos(M6) {
        H(P8 => ({
          ...P8,
          todos: {
            ...P8.todos,
            [A0]: M6
          }
        }));
      },
      getTodos() {
        return K.todos[A0] || [];
      },
      onChangeAPIKey: N0,
      readFileState: D0.current,
      setToolJSX: T0,
      addNotification: n1,
      setToolPermissionContext: JA,
      onChangeDynamicMcpConfig: u,
      onInstallIDEExtension: v4,
      nestedMemoryAttachmentTriggers: new Set(),
      setResponseLength: p6,
      setStreamMode: A1,
      setSpinnerMessage: F8,
      setSpinnerColor: c7,
      setSpinnerShimmerColor: g9,
      setInProgressToolUseIDs: ZB,
      agentId: A0,
      resume: U1
    };
  }, [k1, H1, B, C, R0, N.resources, K9, j, cA, P2, N0, n1, JA, u, A0, U1, dB, x4, H, K.todos]);
  async function FQ() {
    N0();
    let yA = sW();
    for (let P8 of yA) {
      D0.current.set(P8.path, {
        content: P8.content,
        timestamp: Date.now()
      });
    }
    if (!Q) {
      return;
    }
    let WB = VA("onInit");
    p6(0);
    F1([]);
    let aQ = await Yg1(Q, "prompt", K.checkpointing, P8 => {
      H(QG => ({
        ...QG,
        checkpointing: P8
      }));
    });
    let cQ = N6A();
    N1(cQ);
    let {
      messages: sQ,
      shouldQuery: L6,
      allowedTools: M6
    } = await QA1({
      input: Q,
      mode: "prompt",
      setIsLoading: s1,
      setToolJSX: T0,
      context: G2(FA, FA, cQ, [], undefined, P),
      ideSelection: I0,
      autocheckpoint: aQ,
      messages: FA,
      setUserInputOnProcessing: B0
    });
    if (sQ.length) {
      for (let e8 of sQ) {
        if (e8.type === "user") {
          d_(Q);
        }
      }
      vA(e8 => [...e8, ...sQ]);
      if (!L6) {
        YA(WB, "onInit-shouldQueryFalse");
        N1(null);
        return;
      }
      let [P8, QG, l4] = await Promise.all([wv(H1, P, Array.from(D.additionalWorkingDirectories.keys()), R0, D), PV(), iw()]);
      let L9 = [...P8, ...(V ? [V] : [])];
      let TF = G2([...FA, ...sQ], sQ, cQ, [], undefined, P);
      let _H = M6 ? {
        ...TF,
        getToolPermissionContext() {
          let e8 = Nv;
          return {
            ...e8,
            alwaysAllowRules: {
              ...e8.alwaysAllowRules,
              command: M6
            }
          };
        }
      } : TF;
      let t8 = lI1();
      for await (let e8 of LE({
        messages: [...FA, ...sQ],
        systemPrompt: L9,
        userContext: QG,
        systemContext: l4,
        canUseTool: OA,
        toolUseContext: _H,
        promptCategory: t8,
        querySource: "repl_main_thread"
      })) {
        QG1(e8, p4 => {
          vA(uG => [...uG, p4]);
        }, p4 => p6(uG => uG + p4.length), A1, F1);
      }
    } else {
      d_(Q);
    }
    d0(V0().hasAcknowledgedCostThreshold || false);
    YA(WB, "onInit-complete");
  }
  async function gQ(yA, WB, aQ, cQ, sQ, L6, M6) {
    let P8 = !FA.find(p4 => p4.type === "user");
    vA(p4 => [...p4, ...WB]);
    p6(0);
    F1([]);
    let QG = WB.filter(p4 => p4.type === "user" || p4.type === "assistant").pop();
    if (cQ) {
      yw.handleQueryStart(R0);
      let p4 = JH(R0);
      if (p4) {
        zBB(p4);
      }
    }
    po();
    if (QG?.type === "user" && typeof QG.message.content === "string") {
      Hr2(QG.message.content);
    }
    if (!P8) {
      H(p4 => ({
        ...p4,
        spinnerTip: undefined
      }));
      ecB(QlB).then(p4 => {
        H(uG => ({
          ...uG,
          spinnerTip: p4?.content
        }));
        if (p4) {
          AlB(p4);
        }
      });
    }
    if (!cQ) {
      YA(yA, "onQueryImpl-shouldQueryFalse");
      N1(null);
      return;
    }
    let l4 = G2([...FA, ...WB], WB, aQ, sQ, M6, L6);
    let [L9, TF, _H] = await Promise.all([wv(H1, L6, Array.from(D.additionalWorkingDirectories.keys()), R0, D), PV(), iw()]);
    let t8 = [...L9, ...(V ? [V] : [])];
    let e8 = lI1();
    for await (let p4 of LE({
      messages: [...FA, ...WB],
      systemPrompt: t8,
      userContext: TF,
      systemContext: _H,
      canUseTool: OA,
      toolUseContext: l4,
      promptCategory: e8,
      querySource: "repl_main_thread"
    })) {
      QG1(p4, uG => {
        vA(YW => [...YW, uG]);
      }, uG => p6(YW => YW + uG.length), A1, F1);
    }
    if (!Q5) {
      vA(p4 => {
        let uG = IX(p4);
        if (Uv(L6) === 1000000) {
          return p4;
        }
        let {
          percentLeft: LY
        } = WS(uG);
        if (LY > 10) {
          return p4;
        }
        let {
          hasAccess: O6
        } = Eg();
        if (!O6) {
          return p4;
        }
        let LI = c40.value;
        let xH = `${LY}% context left${Id() ? " until auto-compact" : ""} · try /model ${LI}`;
        let dV = C7(xH, "suggestion");
        mA(true);
        return [...p4, dV];
      });
    }
    YA(yA, "onQueryImpl-complete");
  }
  async function P9(yA, WB, aQ, cQ, sQ, L6) {
    if (b1.current) {
      J1("tengu_concurrent_onquery_detected", {});
      J1("tengu_concurrent_onquery_blocked", {});
      let P8 = {
        type: "system",
        content: "Previous query still processing. Please try again.",
        timestamp: new Date().toISOString(),
        uuid: qW1(),
        level: "warning"
      };
      vA(QG => [...QG, P8]);
      s1(false);
      return;
    }
    let M6 = VA("onQuery");
    b1.current = true;
    try {
      await gQ(M6, yA, WB, aQ, cQ, sQ, L6);
    } finally {
      b1.current = false;
    }
  }
  Z0B();
  SmB(FA, FA.length === G?.length);
  kcB();
  YB.useEffect(() => {
    if (T2.length < 1) {
      return;
    }
    let yA = V0();
    PA({
      ...yA,
      promptQueueUseCount: (yA.promptQueueUseCount ?? 0) + 1
    });
  }, [T2.length]);
  let H9 = !y1 && V2;
  YB.useEffect(() => {
    fY1.recordUserActivity();
    yB1();
  }, [Z2, EB]);
  YB.useEffect(() => {
    if (y1) {
      return;
    }
    if (EB === 0) {
      return;
    }
    let yA = setTimeout(() => {
      let WB = Date.now() - TK1();
      if (!y1 && r0.length === 0 && !f0 && !H9 && !N6 && WB >= V0().messageIdleNotifThresholdMs) {
        O01({
          message: "Claude is waiting for your input"
        });
      }
    }, IdB());
    return () => clearTimeout(yA);
  }, [y1, r0.length, f0, H9, N6, FA, EB]);
  YB.useEffect(() => {
    FQ();
    return () => {
      yw.shutdown();
    };
  }, []);
  let {
    internal_eventEmitter: N9,
    internal_resetLineCount: T8
  } = x_();
  let [C3, U3] = YB.useState(0);
  YB.useEffect(() => {
    let yA = () => {
      process.stdout.write(`
Claude Code has been suspended. Run \`fg\` to bring Claude Code back.
Note: ctrl + z now suspends Claude Code, ctrl + _ undoes input.
`);
    };
    let WB = () => {
      T8();
      U3(aQ => aQ + 1);
    };
    N9?.on("suspend", yA);
    N9?.on("resume", WB);
    return () => {
      N9?.off("suspend", yA);
      N9?.off("resume", WB);
    };
  }, [N9, T8]);
  let FJ = YB.useMemo(() => zF(fA).filter(E_1), [fA]);
  mcB(o, m, a, I1, G3);
  let M7 = K.todos[A0];
  let [jZ, BG] = YB.useState(null);
  let [Q9, GW] = YB.useState(false);
  if (o === "transcript") {
    return H4.createElement(H4.Fragment, null, H4.createElement(ZW1, {
      messages: FA,
      normalizedMessageHistory: FJ,
      tools: H1,
      verbose: true,
      toolJSX: null,
      toolUseConfirmQueue: [],
      inProgressToolUseIDs: nA,
      isMessageSelectorVisible: false,
      conversationId: q1,
      toolPermissionContext: D,
      screen: o,
      agentDefinitions: F,
      screenToggleId: S,
      streamingToolUses: G1,
      showAllInTranscript: W1
    }), H4.createElement(k, {
      alignItems: "center",
      alignSelf: "center",
      borderTopColor: "secondaryBorder",
      borderBottom: false,
      borderLeft: false,
      borderRight: false,
      borderStyle: "single",
      marginTop: 1,
      paddingLeft: 2,
      width: "100%"
    }, H4.createElement(O, {
      dimColor: true
    }, "Showing detailed transcript · Ctrl+R to toggle")));
  }
  return H4.createElement(uf1, {
    key: C3,
    dynamicMcpConfig: j,
    isStrictMcpConfig: X
  }, H4.createElement(ZW1, {
    messages: FA,
    normalizedMessageHistory: FJ,
    tools: H1,
    verbose: C,
    toolJSX: f0,
    toolUseConfirmQueue: r0,
    inProgressToolUseIDs: nA,
    isMessageSelectorVisible: N6,
    conversationId: q1,
    toolPermissionContext: D,
    screen: o,
    screenToggleId: S,
    streamingToolUses: G1,
    showAllInTranscript: W1,
    agentDefinitions: F
  }), l1 && H4.createElement(k, {
    paddingTop: 1
  }, H4.createElement(O, {
    color: "secondaryText"
  }, "> ", l1)), f0 && H4.createElement(k, {
    flexDirection: "column",
    width: "100%"
  }, f0.jsx), H4.createElement(k, {
    flexDirection: "column",
    width: "100%"
  }, t0 && H4.createElement(wSB, {
    mode: H0,
    spinnerTip: K.spinnerTip,
    currentResponseLength: H3,
    overrideMessage: q6,
    verbose: C,
    todos: M7,
    overrideColor: z3,
    overrideShimmerColor: D3
  }), !f0 && r0[0] !== undefined && !N6 && H4.createElement(UdB, {
    onDone: () => MA(([yA, ...WB]) => WB),
    onReject: UA,
    toolUseConfirm: r0[0],
    toolUseContext: G2(FA, FA, h1 ?? E4(), [], undefined, P),
    verbose: C
  }), !f0 && r0.length === 0 && !N6 && H9 && H4.createElement(RmB, {
    onDone: () => {
      p1(false);
      d0(true);
      let yA = V0();
      PA({
        ...yA,
        hasAcknowledgedCostThreshold: true
      });
      J1("tengu_cost_threshold_acknowledged", {});
    }
  }), !f0 && r0.length === 0 && !N6 && !H9 && !jZ && !Q9 && B4 && H4.createElement(BBB, {
    onDone: () => T1(false),
    installationStatus: K9
  }), jZ, r0.length === 0 && !f0?.shouldHidePromptInput && !N6 && !H9 && !jZ && !B4 && !Q9 && H4.createElement(H4.Fragment, null, H4.createElement(rcB, {
    state: HA.state,
    handleSelect: HA.handleSelect,
    inputValue: Z2,
    setInputValue: B2
  }), H4.createElement(jcB, {
    debug: B,
    ideSelection: I0,
    getToolUseContext: G2,
    toolPermissionContext: D,
    setToolPermissionContext: JA,
    apiKeyStatus: O0,
    commands: k1,
    isLoading: y1,
    onExit: async () => {
      GW(true);
      let yA = await eh1.call(() => {});
      BG(yA);
    },
    onQuery: P9,
    verbose: C,
    messages: FA,
    setToolJSX: T0,
    onAutoUpdaterResult: r1,
    autoUpdaterResult: C1,
    input: Z2,
    onInputChange: B2,
    mode: F2,
    onModeChange: bA,
    queuedCommands: T2,
    setQueuedCommands: x4,
    submitCount: EB,
    onSubmitCountChange: yA => {
      F0(undefined);
      return w6(yA);
    },
    setIsLoading: s1,
    setUserInputOnProcessing: B0,
    setAbortController: N1,
    onShowMessageSelector: () => o8(yA => !yA),
    notification: P1,
    addNotification: n1,
    mcpClients: R0,
    pastedContents: $6,
    setPastedContents: r8,
    vimMode: OQ,
    setVimMode: q9,
    ideInstallationStatus: K9,
    showBashesDialog: A4,
    setShowBashesDialog: HQ
  }))), N6 && H4.createElement(dmB, {
    messages: FA,
    onPreRestore: QA,
    onRestoreWorkspace: async yA => {
      let WB = yA.autocheckpoint?.checkpointId;
      if (!WB) {
        throw new Error("Checkpoint not found");
      }
      try {
        return await bmB(WB, K.checkpointing, cQ => {
          H(sQ => ({
            ...sQ,
            checkpointing: cQ
          }));
        });
      } catch (aQ) {
        w1(aQ);
        throw aQ;
      }
    },
    onRestoreMessage: async yA => {
      let WB = FA.indexOf(yA);
      let aQ = FA.slice(0, WB);
      setImmediate(async () => {
        await G3();
        vA([...aQ]);
        Q0(qW1());
        if (typeof yA.message.content === "string") {
          let cQ = yA.message.content;
          let sQ = T4(cQ, "bash-input");
          let L6 = T4(cQ, "command-name");
          if (sQ) {
            B2(sQ);
            bA("bash");
          } else if (L6) {
            let M6 = T4(cQ, "command-args") || "";
            B2(`${L6} ${M6}`);
            bA("prompt");
          } else {
            B2(cQ);
            bA("prompt");
          }
        } else if (Array.isArray(yA.message.content) && yA.message.content.length >= 2 && yA.message.content.some(cQ => cQ.type === "image") && yA.message.content.some(cQ => cQ.type === "text")) {
          let cQ = yA.message.content.find(L6 => L6.type === "text");
          if (cQ && cQ.type === "text") {
            B2(cQ.text);
            bA("prompt");
          }
          let sQ = yA.message.content.filter(L6 => L6.type === "image");
          if (sQ.length > 0) {
            let L6 = {};
            sQ.forEach((M6, P8) => {
              if (M6.source.type === "base64") {
                L6[P8 + 1] = {
                  id: P8 + 1,
                  type: "image",
                  content: M6.source.data,
                  mediaType: M6.source.media_type
                };
              }
            });
            r8(L6);
          }
        }
      });
    },
    onClose: () => o8(false)
  }));
}