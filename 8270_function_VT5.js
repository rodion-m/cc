function VT5(A, B) {
  return vcB.useCallback(async (Q, Z, G, Y, I, W) => {
    return new Promise(J => {
      function X() {
        J1("tengu_tool_use_cancelled", {
          messageID: Y.message.id,
          toolName: Q.name
        });
      }
      function F() {
        J({
          behavior: "ask",
          message: tZ1
        });
        G.abortController.abort();
      }
      if (G.abortController.signal.aborted) {
        X();
        F();
        return;
      }
      return (W !== undefined ? Promise.resolve(W) : O$(Q, Z, G, Y, I)).then(async K => {
        if (K.behavior === "allow") {
          J1("tengu_tool_use_granted_in_config", {
            messageID: Y.message.id,
            toolName: Q.name
          });
          if (CW1(Q.name)) {
            let z = EW1(Q, Z, "accept", "config");
            Wp()?.add(1, z);
          }
          UW1(G, I, "accept", "config");
          $W1(Q.name, "accept", "config");
          J({
            ...K,
            updatedInput: Z,
            userModified: false
          });
          return;
        }
        let H = await Q.description(Z, {
          isNonInteractiveSession: G.options.isNonInteractiveSession,
          getToolPermissionContext: G.getToolPermissionContext,
          tools: G.options.tools
        });
        if (G.abortController.signal.aborted) {
          X();
          F();
          return;
        }
        switch (K.behavior) {
          case "deny":
            {
              J1("tengu_tool_use_denied_in_config", {
                messageID: Y.message.id,
                toolName: Q.name
              });
              if (CW1(Q.name)) {
                let z = EW1(Q, Z, "reject", "config");
                Wp()?.add(1, z);
              }
              UW1(G, I, "reject", "config");
              $W1(Q.name, "reject", "config");
              J(K);
              return;
            }
          case "ask":
            {
              A(z => [...z, {
                assistantMessage: Y,
                tool: Q,
                description: H,
                input: Z,
                toolUseContext: G,
                permissionResult: K,
                onAbort() {
                  X();
                  J1("tengu_tool_use_rejected_in_prompt", {
                    messageID: Y.message.id,
                    toolName: Q.name
                  });
                  if (CW1(Q.name)) {
                    let D = EW1(Q, Z, "reject", "user_abort");
                    Wp()?.add(1, D);
                  }
                  UW1(G, I, "reject", "user_abort");
                  $W1(Q.name, "reject", "user_abort");
                  F();
                },
                onAllow(D, C) {
                  Mz1(C);
                  let w = Wh(G.getToolPermissionContext(), C);
                  B(w);
                  let L = C.some(M => hr1(M.destination));
                  J1(L ? "tengu_tool_use_granted_in_prompt_permanent" : "tengu_tool_use_granted_in_prompt_temporary", {
                    messageID: Y.message.id,
                    toolName: Q.name
                  });
                  let N = L ? "user_permanent" : "user_temporary";
                  if (CW1(Q.name)) {
                    let M = EW1(Q, D, "accept", N);
                    Wp()?.add(1, M);
                  }
                  UW1(G, I, "accept", N);
                  $W1(Q.name, "accept", N);
                  let T = Q.inputsEquivalent ? !Q.inputsEquivalent(Z, D) : false;
                  J({
                    behavior: "allow",
                    updatedInput: D,
                    userModified: T
                  });
                },
                onReject() {
                  J1("tengu_tool_use_rejected_in_prompt", {
                    messageID: Y.message.id,
                    toolName: Q.name
                  });
                  if (CW1(Q.name)) {
                    let D = EW1(Q, Z, "reject", "user_reject");
                    Wp()?.add(1, D);
                  }
                  UW1(G, I, "reject", "user_reject");
                  $W1(Q.name, "reject", "user_reject");
                  F();
                }
              }]);
              return;
            }
        }
      }).catch(K => {
        if (K instanceof uF) {
          X();
          F();
        } else {
          w1(K);
        }
      });
    });
  }, [A, B]);
}