async function* jM5(A, B, Q, Z, G, Y) {
  let I = A.inputSchema.safeParse(Q);
  if (!I.success) {
    let M = $mB(A.name, I.error);
    J1("tengu_tool_use_error", {
      error: "InputValidationError",
      messageID: Y.message.id,
      toolName: A.name
    });
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: `<tool_use_error>InputValidationError: ${M}</tool_use_error>`,
          is_error: true,
          tool_use_id: B
        }],
        toolUseResult: `InputValidationError: ${I.error.message}`
      })
    };
    return;
  }
  let W = A.inputSchema.safeParse(Q);
  if (!W.success) {
    let M = $mB(A.name, W.error);
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: `<tool_use_error>InputValidationError: ${M}</tool_use_error>`,
          is_error: true,
          tool_use_id: B
        }],
        toolUseResult: `InputValidationError: ${W.error.message}`
      })
    };
    return;
  }
  let J = await A.validateInput?.(W.data, Z);
  if (J?.result === false) {
    J1("tengu_tool_use_error", {
      messageID: Y.message.id,
      toolName: A.name,
      errorCode: J.errorCode
    });
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: `<tool_use_error>${J.message}</tool_use_error>`,
          is_error: true,
          tool_use_id: B
        }],
        toolUseResult: `Error: ${J.message}`
      })
    };
    return;
  }
  let X = W.data;
  let F = false;
  let V;
  let K;
  let H = Date.now();
  try {
    let M = Z.getToolPermissionContext()?.mode;
    let P = E9B(A.name, B, X, M, Z.abortController.signal);
    let _ = [];
    for await (let b of P) {
      if (b.message) {
        yield {
          message: b.message
        };
      }
      if (b.blockingErrors) {
        _ = b.blockingErrors;
      }
      if (b.preventContinuation) {
        F = true;
        if (b.stopReason) {
          V = b.stopReason;
        }
      }
      if (b.permissionBehavior !== undefined) {
        x1(`Hook result has permissionBehavior=${b.permissionBehavior}`);
        let j = {
          type: "hook",
          hookName: `PreToolUse:${A.name}`,
          reason: b.hookPermissionDecisionReason
        };
        if (b.permissionBehavior === "allow") {
          K = {
            behavior: "allow",
            updatedInput: X,
            decisionReason: j
          };
        } else {
          K = {
            behavior: b.permissionBehavior,
            message: `Hook requested permission behavior: ${b.permissionBehavior}`,
            decisionReason: j
          };
        }
      }
    }
    if (Z.abortController.signal.aborted) {
      J1("tengu_pre_tool_hooks_cancelled", {
        toolName: A.name
      });
      yield {
        message: sA({
          content: [U_1(B)],
          toolUseResult: mx
        })
      };
      return;
    }
    if (_.length > 0) {
      let b = z9B(A.name, _);
      K = {
        behavior: "deny",
        message: b,
        decisionReason: {
          type: "hook",
          hookName: `PreToolUse:${A.name}`,
          reason: b
        }
      };
    }
  } catch (M) {
    let P = Date.now() - H;
    J1("tengu_pre_tool_hook_error", {
      messageID: Y.message.id,
      toolName: A.name,
      isMcp: A.isMcp ?? false,
      duration: P
    });
    yield {
      message: C7(`Pre-tool hook failed: ${ET0(M)}`, "warning", B)
    };
    yield {
      message: sA({
        content: [U_1(B)],
        toolUseResult: mx
      })
    };
    Gg1(Z, B);
    return;
  }
  let z;
  if (K !== undefined && K.behavior === "allow") {
    x1(`Hook approved tool use for ${A.name}, bypassing permission check`);
    z = K;
  } else if (K !== undefined && K.behavior === "deny") {
    x1(`Hook denied tool use for ${A.name}`);
    z = K;
  } else {
    let M = K?.behavior === "ask" ? K : undefined;
    z = await G(A, X, Z, Y, B, M);
  }
  if (z.behavior !== "allow") {
    let M = z.message;
    if (F) {
      M = `Execution stopped by PreToolUse hook${V ? `: ${V}` : ""}`;
    }
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: M,
          is_error: true,
          tool_use_id: B
        }],
        toolUseResult: `Error: ${M}`
      })
    };
    return;
  }
  X = z.updatedInput;
  if (A.name === "Bash" && X) {
    let M = X;
    if (M.command) {
      x1(`Bash tool invoked with command: ${M.command}`);
      if (M.description) {
        x1(`Bash tool description: ${M.description}`);
      }
      if (M.timeout) {
        x1(`Bash tool timeout: ${M.timeout}ms`);
      }
      if (M.sandbox !== undefined) {
        x1(`Bash tool sandbox mode: ${M.sandbox}`);
      }
    }
  }
  let D = {};
  if (A.name === "Bash" && "command" in X) {
    let M = X;
    D = {
      bash_command: M.command.trim().split(/\s+/)[0] || "",
      full_command: M.command,
      ...(M.timeout !== undefined && {
        timeout: M.timeout
      }),
      ...(M.description !== undefined && {
        description: M.description
      }),
      ...(M.sandbox !== undefined && {
        sandbox: M.sandbox
      })
    };
  }
  let C = Date.now();
  let w = null;
  let L = Z.toolDecisions?.get(B);
  try {
    let M = A.call(X, {
      ...Z,
      userModified: z.userModified ?? false
    }, G, Y);
    for await (let P of M) {
      switch (P.type) {
        case "result":
          {
            let _ = Date.now() - C;
            Ci1(_);
            w = P.data;
            J1("tengu_tool_use_success", {
              messageID: Y.message.id,
              toolName: A.name,
              isMcp: A.isMcp ?? false,
              durationMs: _
            });
            _w("tool_result", {
              tool_name: A.name,
              success: "true",
              duration_ms: String(_),
              ...(Object.keys(D).length > 0 && {
                tool_parameters: JSON.stringify(D)
              }),
              ...(L && {
                decision_source: L.source,
                decision_type: L.decision
              })
            });
            yield {
              message: sA({
                content: [A.mapToolResultToToolResultBlockParam(P.data, B)],
                toolUseResult: P.data
              }),
              contextModifier: P.contextModifier ? {
                toolUseID: B,
                modifyContext: P.contextModifier
              } : undefined
            };
            if (P.newMessages && P.newMessages.length > 0) {
              for (let b of P.newMessages) {
                yield {
                  message: b
                };
              }
            }
            if (F) {
              yield {
                message: C7(V || "Execution stopped by hook", "warning", B, true)
              };
            }
            break;
          }
        case "progress":
          J1("tengu_tool_use_progress", {
            messageID: Y.message.id,
            toolName: A.name,
            isMcp: A.isMcp ?? false
          });
          yield {
            message: B9B({
              toolUseID: P.toolUseID,
              parentToolUseID: B,
              data: P.data
            })
          };
          break;
      }
    }
  } catch (M) {
    let P = Date.now() - C;
    Ci1(P);
    if (!(M instanceof uF)) {
      if (!(M instanceof VN)) {
        w1(M instanceof Error ? M : new Error(String(M)));
      }
      J1("tengu_tool_use_error", {
        messageID: Y.message.id,
        toolName: A.name,
        isMcp: A.isMcp ?? false
      });
      _w("tool_result", {
        tool_name: A.name,
        use_id: B,
        success: "false",
        duration_ms: String(P),
        error: M instanceof Error ? M.message : String(M),
        ...(Object.keys(D).length > 0 && {
          tool_parameters: JSON.stringify(D)
        }),
        ...(L && {
          decision_source: L.source,
          decision_type: L.decision
        })
      });
    }
    let _ = ET0(M);
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: _,
          is_error: true,
          tool_use_id: B
        }],
        toolUseResult: `Error: ${_}`
      })
    };
    return;
  } finally {
    if (L) {
      Z.toolDecisions?.delete(B);
    }
  }
  let N = Z.abortController.signal.aborted;
  let T = Date.now();
  try {
    let M = Z.getToolPermissionContext()?.mode;
    let P = $9B(A.name, B, z.updatedInput, w, M, Z.abortController.signal);
    let _ = [];
    let b = false;
    let j;
    let l = [];
    for await (let u of P) {
      if (u.message) {
        yield {
          message: u.message
        };
      }
      if (u.blockingErrors) {
        _ = u.blockingErrors;
      }
      if (u.preventContinuation) {
        b = true;
        if (u.stopReason) {
          j = u.stopReason;
        }
      }
      if (u.additionalContexts && u.additionalContexts.length > 0) {
        l.push(...u.additionalContexts);
      }
    }
    if (!N && Z.abortController.signal.aborted) {
      J1("tengu_post_tool_hooks_cancelled", {
        toolName: A.name
      });
      yield {
        message: C7(`PostToolUse:${A.name} hook execution cancelled`, "warning", B)
      };
      return;
    }
    if (b) {
      yield {
        message: C7(j || "Execution stopped by PostToolUse hook", "warning", B, true)
      };
      return;
    }
    if (_.length > 0) {
      let u = D9B(A.name, _);
      yield {
        message: sA({
          content: u
        })
      };
    }
    if (l.length > 0) {
      yield {
        message: sA({
          content: `<post-tool-use-hook>${l.join(`

`)}</post-tool-use-hook>`
        })
      };
    }
  } catch (M) {
    let P = Date.now() - T;
    J1("tengu_post_tool_hook_error", {
      messageID: Y.message.id,
      toolName: A.name,
      isMcp: A.isMcp ?? false,
      duration: P
    });
    yield {
      message: C7(`PostToolUse hook failed: ${ET0(M)}`, "warning", B)
    };
  }
}