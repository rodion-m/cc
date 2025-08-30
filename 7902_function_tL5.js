({
  messages: A,
  normalizedMessageHistory: B,
  tools: Q,
  verbose: Z,
  toolJSX: G,
  toolUseConfirmQueue: Y,
  inProgressToolUseIDs: I,
  isMessageSelectorVisible: W,
  conversationId: J,
  screen: X,
  screenToggleId: F,
  streamingToolUses: V,
  showAllInTranscript: K = false,
  toolPermissionContext: H,
  agentDefinitions: z
}) => {
  let D = ZO();
  let {
    columns: C
  } = CQ();
  let w = QmB();
  let L = A0B();
  let [N, T] = EQ.useState([]);
  let M = H?.networkSandboxConfig ?? {
    type: "unrestricted"
  };
  let P = VM(M) ? M.allowedHosts.length : null;
  EQ.useEffect(() => {
    Ld().then(m => T(m));
  }, []);
  let _ = ov.useMemo(() => [...B, ...zF(A).filter(E_1)], [A, B]);
  let b = ov.useMemo(() => new Set(Object.keys($_1(_))), [_]);
  let j = ov.useMemo(() => G9B(_), [_]);
  let l = ov.useMemo(() => V.filter(m => {
    if (I.has(m.contentBlock.id)) {
      return false;
    }
    if (_.some(S => S.type === "assistant" && S.message.content[0].type === "tool_use" && S.message.content[0].id === m.contentBlock.id)) {
      return false;
    }
    return true;
  }), [V, I, _]);
  let u = ov.useMemo(() => l.flatMap(m => zF([sU({
    content: [m.contentBlock]
  })])), [l]);
  let o = ov.useCallback(m => {
    let S = X === "transcript";
    let a = S && !K;
    let W1 = Q9B(_.filter(n1 => n1.type !== "progress").filter(n1 => W9B(n1, S)), u);
    let I1 = a ? W1.slice(-QW1) : W1;
    let P1 = a && W1.length > QW1;
    return [{
      type: "static",
      jsx: EQ.createElement(k, {
        flexDirection: "column",
        gap: 1,
        key: `logo-${J}-${F}`
      }, EQ.createElement(R01, {
        model: D
      }), AT1() ? EQ.createElement(kW0, null) : EQ.createElement(BmB, {
        agentDefinitions: z
      }))
    }, ...(w ? [{
      type: "static",
      jsx: EQ.createElement(k, {
        key: `max-subscription-${J}-${F}`
      }, EQ.createElement(ZmB, null))
    }] : []), ...(L && !w ? [{
      type: "static",
      jsx: EQ.createElement(k, {
        key: `subscription-upsell-${J}-${F}`
      }, EQ.createElement(B0B, null))
    }] : []), ...(P !== null ? [{
      type: "static",
      jsx: EQ.createElement(k, {
        key: `network-restrictions-${J}-${F}`,
        flexDirection: "row",
        paddingLeft: 1,
        marginTop: 1
      }, EQ.createElement(O, {
        color: "success"
      }, AA.bullet, " "), EQ.createElement(O, {
        color: "success"
      }, P === 0 ? "Network access is fully restricted for non-MCP tools" : `Network access is restricted to ${P} hosts for non-MCP tools`))
    }] : []), ...(N.length > 0 ? [{
      type: "static",
      jsx: EQ.createElement(k, {
        key: `install-messages-${J}-${F}`,
        flexDirection: "column",
        paddingLeft: 1
      }, N.map((n1, Y0) => EQ.createElement(k, {
        key: Y0,
        flexDirection: "row",
        marginTop: 1
      }, EQ.createElement(O, {
        color: "warning"
      }, AA.bullet), EQ.createElement(O, {
        color: "warning"
      }, " ", n1))))
    }] : []), ...(P1 ? [{
      type: "static",
      jsx: EQ.createElement(IA1, {
        key: `truncation-indicator-${J}-${F}`,
        dividerChar: "─",
        title: `Ctrl+E to show ${o1.bold(_.length - QW1)} previous messages`,
        titleColor: "secondaryText",
        dividerColor: "secondaryBorder",
        width: C
      })
    }] : []), ...(S && K && _.length > QW1 ? [{
      type: "static",
      jsx: EQ.createElement(IA1, {
        key: `hide-indicator-${J}-${F}`,
        dividerChar: "─",
        title: `Ctrl+E to hide ${o1.bold(_.length - QW1)} previous messages`,
        titleColor: "secondaryText",
        dividerColor: "secondaryBorder",
        width: C
      })
    }] : []), ...I1.map(n1 => {
      let Y0 = BG1(n1);
      let R0 = I9B(n1, _);
      return {
        type: eL5(n1, I1, new Set(V.map(H1 => H1.contentBlock.id)), b, X) ? "static" : "transient",
        jsx: EQ.createElement(k, {
          key: `${n1.uuid}-${J}-${F}`,
          width: C,
          flexDirection: "row",
          flexWrap: "nowrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1
        }, EQ.createElement(BA1, {
          message: n1,
          messages: _,
          addMargin: true,
          tools: Q,
          verbose: m,
          erroredToolUseIDs: j,
          inProgressToolUseIDs: I,
          progressMessagesForMessage: R0,
          shouldAnimate: (!G || !!G.shouldContinueAnimation) && !Y.length && !W && (!Y0 || I.has(Y0)),
          shouldShowDot: true,
          resolvedToolUseIDs: b
        }), EQ.createElement(GmB, {
          message: n1,
          isTranscriptMode: S
        }))
      };
    }), ...(yQB() ? [{
      type: "static",
      jsx: EQ.createElement(k, {
        key: `data-sharing-${J}-${F}`
      }, EQ.createElement(_QB, null))
    }] : [])];
  }, [X, K, _, J, F, D, w, L, N, C, u, Q, j, I, G, Y.length, W, b, V, P, z]);
  return EQ.createElement(EQ.Fragment, null, EQ.createElement(_R1, {
    key: `static-messages-${J}-${F}`,
    items: o(Z).filter(m => m.type === "static")
  }, m => m.jsx), o(Z).filter(m => m.type === "transient").map(m => m.jsx));
}