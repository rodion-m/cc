async function NpB(A, B, Q, Z, G, Y, I, W, J) {
  let X = [];
  if (await z01()) {
    await zgB();
  }
  if (J.continue) {
    try {
      J1("tengu_continue_print", {});
      let N = await Qb(undefined, Y.concat(I));
      if (N) {
        X = N.messages;
      }
    } catch (N) {
      w1(N instanceof Error ? N : new Error(String(N)));
      C5(1);
      return;
    }
  }
  if (J.teleport) {
    try {
      J1("tengu_teleport_print", {});
      let N = typeof J.teleport === "string" ? J.teleport : null;
      X = (await MP0(N)).messages;
    } catch (N) {
      w1(N instanceof Error ? N : new Error(String(N)));
      C5(1);
      return;
    }
  }
  if (J.resume) {
    try {
      J1("tengu_resume_print", {});
      let N = qpB(typeof J.resume === "string" ? J.resume : "");
      if (!N) {
        process.stderr.write(`Error: --resume requires a valid session ID when used with --print
`);
        process.stderr.write(`Usage: claude -p --resume <session-id>
`);
        if (typeof J.resume === "string") {
          process.stderr.write(`Session IDs must be in UUID format (e.g., 550e8400-e29b-41d4-a716-446655440000)
`);
          process.stderr.write(`Provided value "${J.resume}" is not a valid UUID
`);
        }
        C5(1);
        return;
      }
      if (N.isUrl && process.env.ENABLE_SESSION_PERSISTENCE === "true") {
        await $VA(N.sessionId, N.ingressUrl);
      }
      let T = await Qb(N.sessionId, Y.concat(I));
      if (!T) {
        if (N.isUrl) {
          X = [];
        } else {
          process.stderr.write(`No conversation found with session ID: ${N.sessionId}
`);
          C5(1);
          return;
        }
      } else {
        X = T.messages;
      }
    } catch (N) {
      w1(N instanceof Error ? N : new Error(String(N)));
      process.stderr.write(`Failed to resume session with --print mode
`);
      C5(1);
      return;
    }
  }
  let F;
  if (typeof A === "string") {
    if (A.trim() !== "") {
      F = Az0([JSON.stringify({
        type: "user",
        session_id: "",
        message: {
          role: "user",
          content: A
        },
        parent_tool_use_id: null
      })]);
    } else {
      F = Az0([]);
    }
  } else {
    F = A;
  }
  let V = J.sdkUrl ? new CP0(J.sdkUrl, F) : new PW1(F);
  let K = Boolean(pF(J.resume));
  let H = Boolean(J.sdkUrl);
  if (!A && !K && !H) {
    process.stderr.write(`Error: Input must be provided either through stdin or as a prompt argument when using --print
`);
    C5(1);
    return;
  }
  if (J.outputFormat === "stream-json" && !J.verbose) {
    process.stderr.write(`Error: When using --print, --output-format=stream-json requires --verbose
`);
    C5(1);
    return;
  }
  let z = [...Y, ...I];
  let D = XS5(J.permissionPromptToolName, V, I);
  if (J.permissionPromptToolName) {
    z = z.filter(N => N.name !== J.permissionPromptToolName);
  }
  let C = N => {
    B = N;
  };
  if (X.length === 0 && !J.continue && !J.resume && !J.teleport) {
    X = [...(await VE("startup")), ...X];
  }
  let w = [];
  for await (let N of WS5(V, () => B, C, Q, [...Z, ...G], z, X, D, W, J)) {
    if (J.outputFormat === "stream-json" && J.verbose) {
      V.write(N);
    }
    if (N.type !== "control_response" && N.type !== "control_request" && N.type !== "control_cancel_request") {
      w.push(N);
    }
  }
  let L = EJ(w);
  switch (J.outputFormat) {
    case "json":
      if (!L || L.type !== "result") {
        throw new Error("No messages returned");
      }
      if (J.verbose) {
        nG(`${JSON.stringify(w)}
`);
        break;
      }
      nG(`${JSON.stringify(L)}
`);
      break;
    case "stream-json":
      break;
    default:
      if (!L || L.type !== "result") {
        throw new Error("No messages returned");
      }
      switch (L.subtype) {
        case "success":
          nG(L.result.endsWith(`
`) ? L.result : `${L.result}
`);
          break;
        case "error_during_execution":
          nG("Execution error");
          break;
        case "error_max_turns":
          nG(`Error: Reached max turns (${J.maxTurns})`);
      }
  }
  C5(L?.type === "result" && L?.is_error ? 1 : 0);
}