async function* YG1(A, B, Q, Z, G = LM, Y = false) {
  let I = A.hook_event_name;
  let W = Q ? `${I}:${Q}` : I;
  if (g2().disableAllHooks) {
    x1(`Skipping hooks for ${W} due to 'disableAllHooks' setting`);
    return;
  }
  x1(`Executing hooks for ${W}`);
  let J = H9B(I, A).filter(N => N.type === "command" || N.type === "callback");
  x1(`Found ${J.length} hook commands to execute`);
  if (J.length === 0) {
    return;
  }
  if (Z?.aborted) {
    return;
  }
  let X;
  try {
    X = JSON.stringify(A);
  } catch (N) {
    w1(Error(`Failed to stringify hook ${W} input`, {
      cause: N
    }));
    yield {
      message: C7(`Failed to prepare hook input: ${N instanceof Error ? N.message : String(N)}`, "warning", B)
    };
    return;
  }
  J1("tengu_run_hook", {
    hookName: W,
    numCommands: J.length
  });
  let F = [];
  for (let N of J) {
    yield {
      message: {
        type: "progress",
        data: {
          type: "running_hook",
          hookName: W,
          command: N.type === "command" ? N.command : "callback"
        },
        parentToolUseID: B,
        toolUseID: `hook-${GG1()}`,
        timestamp: new Date().toISOString(),
        uuid: GG1()
      }
    };
  }
  let V = J.map(async N => {
    if (N.type === "callback") {
      let _;
      let b;
      if (Z) {
        let j = uC0(Z, AbortSignal.timeout(G));
        _ = j.signal;
        b = j.cleanup;
      } else {
        _ = AbortSignal.timeout(G);
      }
      return Qf6(B, N, A, _).finally(b);
    }
    let T = N.timeout ? N.timeout * 1000 : G;
    let M;
    let P;
    if (Z) {
      let _ = uC0(Z, AbortSignal.timeout(T));
      M = _.signal;
      P = _.cleanup;
    } else {
      M = AbortSignal.timeout(T);
    }
    try {
      x1(`Executing hook command: ${N.command} with timeout ${T}ms`);
      let _ = await mC0(N.command, X, M);
      P?.();
      x1(`Hook command completed with status ${_.status}: ${N.command}`);
      if (_.stdout) {
        x1(`Hook stdout: ${_.stdout.substring(0, 200)}...`);
      }
      if (_.stderr) {
        x1(`Hook stderr: ${_.stderr}`);
      }
      if (_.aborted) {
        return {
          message: C7(`${o1.bold(W)} [${N.command}] ${o1.yellow("cancelled")}`, "info", B),
          outcome: "cancelled"
        };
      }
      let {
        json: b,
        plainText: j,
        validationError: l
      } = eb6(_.stdout);
      if (l) {
        return {
          message: C7(`${o1.bold(W)} [${N.command}] ${o1.yellow("JSON validation failed")}:
${l}`, "warning", B),
          outcome: "non_blocking_error"
        };
      }
      if (b) {
        x1(`Parsed JSON output from hook: ${JSON.stringify(b)}`);
        let u = K9B(b, N.command, I);
        x1(`Processed hook result: ${JSON.stringify(u)}`);
        if (!b.suppressOutput && j && _.status === 0) {
          let o = `${o1.bold(W)} [${N.command}] completed successfully`;
          return {
            ...u,
            message: u.message || C7(o, "info", B),
            outcome: "success"
          };
        }
        return {
          ...u,
          outcome: "success"
        };
      }
      if (_.status === 0) {
        let u = `${o1.bold(W)} [${N.command}] completed successfully`;
        if (_.stdout.trim()) {
          u += `: ${_.stdout.trim()}`;
        }
        return {
          message: C7(u, "info", B),
          outcome: "success",
          ...(Y && _.stdout ? {
            additionalContext: _.stdout.trim()
          } : {})
        };
      }
      if (_.status === 2) {
        return {
          blockingError: {
            blockingError: `[${N.command}]: ${_.stderr || "No stderr output"}`,
            command: N.command
          },
          outcome: "blocking"
        };
      }
      return {
        message: C7(`${o1.bold(W)} [${N.command}] failed with non-blocking status code ${_.status}: ${_.stderr || "No stderr output"}`, "warning", B),
        outcome: "non_blocking_error"
      };
    } catch (_) {
      P?.();
      let b = _ instanceof Error ? _.message : String(_);
      return {
        message: C7(`${o1.bold(W)} [${N.command}] failed to run: ${b}`, "warning", B),
        outcome: "non_blocking_error"
      };
    }
  });
  let K = await Promise.all(V);
  let H = {
    success: 0,
    blocking: 0,
    non_blocking_error: 0,
    cancelled: 0
  };
  let z = false;
  let D;
  let C;
  let w;
  let L = [];
  for (let N of K) {
    if (!N) {
      continue;
    }
    if (N.outcome) {
      H[N.outcome]++;
    }
    if (N.preventContinuation) {
      z = true;
      if (N.stopReason) {
        D = N.stopReason;
      }
    }
    if (N.blockingError) {
      F.push(N.blockingError);
    }
    if (N.message) {
      yield {
        message: N.message
      };
    }
    if (N.systemMessage) {
      yield {
        message: N.systemMessage
      };
    }
    if (N.additionalContext) {
      L.push(N.additionalContext);
    }
    if (N.permissionBehavior) {
      switch (N.permissionBehavior) {
        case "deny":
          w = "deny";
          break;
        case "ask":
          if (w !== "deny") {
            w = "ask";
          }
          break;
        case "allow":
          if (!w) {
            w = "allow";
          }
          break;
        case "passthrough":
          break;
      }
    }
    if (N.hookPermissionDecisionReason) {
      C = N.hookPermissionDecisionReason;
    }
  }
  J1("tengu_repl_hook_finished", {
    hookName: W,
    numCommands: J.length,
    numSuccess: H.success,
    numBlocking: H.blocking,
    numNonBlockingError: H.non_blocking_error,
    numCancelled: H.cancelled
  });
  yield {
    blockingErrors: F
  };
  if (w !== undefined) {
    yield {
      permissionBehavior: w,
      hookPermissionDecisionReason: C
    };
  }
  if (L.length > 0) {
    yield {
      additionalContexts: L
    };
  }
  if (z) {
    yield {
      preventContinuation: true,
      stopReason: D
    };
  }
}