async N => {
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
  }