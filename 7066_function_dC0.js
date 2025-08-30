async function dC0(A, B, Q, Z = LM) {
  let G = A.hook_event_name;
  let Y = B ? `${G}:${B}` : G;
  if (g2().disableAllHooks) {
    x1(`Skipping hooks for ${Y} due to 'disableAllHooks' setting`);
    return [];
  }
  let I = H9B(G, A).filter(F => F.type === "command");
  if (I.length === 0) {
    return [];
  }
  if (Q?.aborted) {
    return [];
  }
  J1("tengu_run_hook", {
    hookName: Y,
    numCommands: I.length
  });
  let W;
  try {
    W = JSON.stringify(A);
  } catch (F) {
    w1(F instanceof Error ? F : new Error(String(F)));
    return [];
  }
  let J = I.map(async F => {
    let V;
    let K;
    let H = F.timeout ? F.timeout * 1000 : Z;
    if (Q) {
      let z = uC0(Q, AbortSignal.timeout(H));
      V = z.signal;
      K = z.cleanup;
    } else {
      V = AbortSignal.timeout(H);
    }
    try {
      let z = await mC0(F.command, W, V);
      K?.();
      if (z.aborted) {
        x1(`${Y} [${F.command}] cancelled`);
        return {
          command: F.command,
          succeeded: false,
          output: "Hook cancelled"
        };
      }
      x1(`${Y} [${F.command}] completed with status ${z.status}`);
      let D = z.status === 0 ? z.stdout || "" : z.stderr || "";
      return {
        command: F.command,
        succeeded: z.status === 0,
        output: D
      };
    } catch (z) {
      K?.();
      let D = z instanceof Error ? z.message : String(z);
      zA(`${Y} [${F.command}] failed to run: ${D}`);
      return {
        command: F.command,
        succeeded: false,
        output: D
      };
    }
  });
  return await Promise.all(J);
}