function dmB({
  messages: A,
  onPreRestore: B,
  onRestoreMessage: Q,
  onRestoreWorkspace: Z,
  onClose: G
}) {
  let Y = BA();
  let [I] = k9();
  let [W, J] = SH.useState(undefined);
  let X = SH.useMemo(tM5, []);
  let F = SH.useMemo(() => [...A.filter(AO5), {
    ...sA({
      content: ""
    }),
    uuid: X
  }], [A, X]);
  let [V, K] = SH.useState(F.length - 1);
  let H = Math.max(0, Math.min(V - Math.floor(LT0 / 2), F.length - LT0));
  let [z, D] = SH.useState(undefined);
  let [C, w] = SH.useState(undefined);
  let [L, N] = SH.useState(false);
  let [T, M] = SH.useState("both");
  SH.useEffect(() => {
    J1("tengu_message_selector_opened", {});
  }, []);
  async function P(m) {
    let S = A.indexOf(m);
    let a = A.length - 1 - S;
    J1("tengu_message_selector_selected", {
      index_from_end: a,
      message_type: m.type,
      is_current_prompt: false
    });
    if (!A.includes(m)) {
      G();
      return;
    }
    let W1 = false;
    if (I.checkpointing.autocheckpointEnabled) {
      let I1 = m.autocheckpoint?.checkpointId;
      if (I1) {
        let P1 = qT0(I1, I.checkpointing);
        if (P1?.commit) {
          let n1 = await NT0(P1, I.checkpointing);
          if (!n1 || n1.insertions > 0 || n1.deletions > 0) {
            w(n1);
            D(m);
            W1 = true;
          }
        }
      }
    }
    if (!W1) {
      B();
      N(true);
      try {
        await Q(m);
        N(false);
        G();
      } catch (I1) {
        w1(I1);
        N(false);
        J("Failed to restore message");
      }
    }
  }
  async function _(m) {
    J1("tengu_message_selector_restore_option_selected", {
      option: m
    });
    if (!z) {
      J("Message not found.");
      return;
    }
    B();
    N(true);
    J(undefined);
    let S = null;
    let a = null;
    if (m === "code" || m === "both") {
      try {
        await Z(z);
      } catch (W1) {
        S = W1;
        w1(S);
      }
    }
    if (m === "conversation" || m === "both") {
      try {
        await Q(z);
      } catch (W1) {
        a = W1;
        w1(a);
      }
    }
    N(false);
    D(undefined);
    if (a && S) {
      J("Failed to restore conversation and code");
    } else if (a) {
      J("Failed to restore conversation");
    } else if (S) {
      J("Failed to restore code");
    } else {
      G();
    }
  }
  let b = I2();
  function j() {
    J1("tengu_message_selector_cancelled", {});
    G();
  }
  s0((m, S) => {
    if (S.tab || S.escape) {
      j();
      return;
    }
    if (L || W || z) {
      return;
    }
    if (S.return) {
      P(F[V]);
      return;
    }
    if (S.upArrow) {
      if (S.ctrl || S.shift || S.meta) {
        K(0);
      } else {
        K(a => Math.max(0, a - 1));
      }
    }
    if (S.downArrow) {
      if (S.ctrl || S.shift || S.meta) {
        K(F.length - 1);
      } else {
        K(a => Math.min(F.length - 1, a + 1));
      }
    }
  });
  let l = I.checkpointing.autocheckpointEnabled && I.checkpointing.status !== "initialized";
  let [u, o] = SH.useState({});
  SH.useEffect(() => {
    async function m() {
      let S = {};
      if (!I.checkpointing.autocheckpointEnabled || l) {
        return S;
      }
      Promise.all(F.map(async (a, W1) => {
        if (A.indexOf(a) >= 0) {
          let P1 = a.autocheckpoint?.checkpointId;
          if (!P1) {
            o(n1 => ({
              ...n1,
              [W1]: undefined
            }));
          } else {
            let n1 = qT0(P1, I.checkpointing);
            if (n1?.commit) {
              let Y0 = await NT0(n1, I.checkpointing);
              if (Y0) {
                o(R0 => ({
                  ...R0,
                  [W1]: Y0
                }));
              }
            } else {
              o(Y0 => ({
                ...Y0,
                [W1]: undefined
              }));
            }
          }
        }
      }));
    }
    m();
  }, [F, l, A, I.checkpointing, o]);
  return ZA.createElement(ZA.Fragment, null, W && ZA.createElement(ZA.Fragment, null, ZA.createElement(k, {
    marginTop: 2,
    padding: 1,
    flexDirection: "column"
  }, ZA.createElement(O, {
    color: "error"
  }, "Error: ", W), ZA.createElement(k, {
    marginTop: 1
  }, ZA.createElement(O, {
    dimColor: true
  }, b.pending ? `Press ${b.keyName} again to exit` : !L ? "Press Enter or Esc to exit" : "")))), !W && ZA.createElement(ZA.Fragment, null, ZA.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "suggestion",
    paddingX: 1,
    marginTop: 1
  }, z && ZA.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, ZA.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, ZA.createElement(O, {
    bold: true,
    color: "suggestion"
  }, "Rewind"), ZA.createElement(O, {
    dimColor: true
  }, "Confirm you want to restore to the point before you sent this message:")), ZA.createElement(k, {
    flexDirection: "column",
    marginBottom: 1,
    paddingLeft: 1,
    borderStyle: "single",
    borderRight: false,
    borderTop: false,
    borderBottom: false,
    borderLeft: true,
    borderColor: "secondaryBorder"
  }, ZA.createElement(mmB, {
    userMessage: z,
    color: "text",
    isCurrent: false,
    paddingRight: 10
  }), ZA.createElement(O, {
    dimColor: true
  }, "(", ei(new Date(z.timestamp)), ")")), ZA.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, ZA.createElement(O, {
    dimColor: true
  }, "The conversation will be forked."), T === "both" || T === "code" ? ZA.createElement(k, {
    flexDirection: "row"
  }, ZA.createElement(O, {
    dimColor: true
  }, "This affects all code", " ", C && ZA.createElement(O, {
    dimColor: true
  }, "(", ZA.createElement(O, {
    color: "diffAddedWord"
  }, C.insertions, " insert(+)", " "), ZA.createElement(O, {
    color: "diffRemovedWord"
  }, C.deletions, " delete(-)"), ")"), " ", "in ", Y.length > 60 ? "your cwd." : Y)) : ZA.createElement(O, {
    dimColor: true
  }, "The code will be unchanged.")), ZA.createElement(SA, {
    isDisabled: L,
    options: eM5,
    onFocus: m => M(m),
    onChange: m => _(m),
    onCancel: () => D(undefined)
  })), !z && ZA.createElement(ZA.Fragment, null, ZA.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, ZA.createElement(O, {
    bold: true,
    color: "suggestion"
  }, "Rewind"), I.checkpointing.autocheckpointEnabled ? ZA.createElement(O, {
    dimColor: true
  }, "Restore the code and/or conversation to the point before…") : ZA.createElement(O, {
    dimColor: true
  }, "Restore (and fork) the conversation to the point before…")), ZA.createElement(k, {
    width: "100%",
    flexDirection: "column"
  }, F.slice(H, H + LT0).map((m, S) => {
    let a = H + S;
    let W1 = a === V;
    let I1 = m.uuid === X;
    let P1 = a in u;
    let n1 = u[a];
    let Y0 = I.checkpointing.autocheckpointEnabled && !l;
    return ZA.createElement(k, {
      key: m.uuid,
      height: 2,
      overflow: "hidden",
      width: "100%",
      flexDirection: "row"
    }, ZA.createElement(k, {
      width: 3,
      minWidth: 3
    }, W1 ? ZA.createElement(O, {
      color: "permission",
      bold: true
    }, AA.pointer, " ") : ZA.createElement(O, null, "  ")), ZA.createElement(k, {
      flexShrink: 1,
      height: 1,
      overflow: "hidden"
    }, ZA.createElement(mmB, {
      userMessage: m,
      color: W1 ? "suggestion" : "secondaryText",
      isCurrent: I1,
      paddingRight: Y0 ? 20 : 10
    })), Y0 && ZA.createElement(k, {
      flexShrink: 0,
      paddingLeft: 4,
      paddingRight: 0,
      flexDirection: "row",
      justifyContent: "flex-end"
    }, P1 && (n1 ? ZA.createElement(k, {
      flexDirection: "row"
    }, ZA.createElement(O, {
      color: "diffAddedWordDimmed"
    }, "+", n1.insertions, " "), ZA.createElement(O, {
      color: "diffRemovedWordDimmed"
    }, "-", n1.deletions, " ")) : ZA.createElement(O, {
      dimColor: true,
      color: "warning"
    }, AA.warning, " No code checkpoint"))));
  })), I.checkpointing.autocheckpointEnabled && l && ZA.createElement(ZA.Fragment, null, ZA.createElement(k, {
    justifyContent: "flex-end"
  }, ZA.createElement(O, {
    color: "warning"
  }, AA.warning, " Code checkpointing disabled", " ", ZA.createElement(O, {
    dimColor: true
  }, "· use /checkpoint fix")))))), ZA.createElement(k, {
    marginLeft: 3
  }, ZA.createElement(O, {
    dimColor: true
  }, b.pending ? ZA.createElement(ZA.Fragment, null, "Press ", b.keyName, " again to exit") : ZA.createElement(ZA.Fragment, null, "↑/↓ to select · Enter to continue · Esc/Tab to cancel")))));
}