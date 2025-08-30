async function M9B(A, B, Q = LM) {
  let Z = {
    ...MM(undefined),
    hook_event_name: "PreCompact",
    trigger: A.trigger,
    custom_instructions: A.customInstructions
  };
  let G = await dC0(Z, A.trigger, B, Q);
  if (G.length === 0) {
    return {};
  }
  let Y = G.filter(W => W.succeeded && W.output.trim().length > 0).map(W => W.output.trim());
  let I = [];
  for (let W of G) {
    if (W.succeeded) {
      if (W.output.trim()) {
        I.push(`PreCompact [${W.command}] completed successfully: ${W.output.trim()}`);
      } else {
        I.push(`PreCompact [${W.command}] completed successfully`);
      }
    } else if (W.output.trim()) {
      I.push(`PreCompact [${W.command}] failed: ${W.output.trim()}`);
    } else {
      I.push(`PreCompact [${W.command}] failed`);
    }
  }
  return {
    newCustomInstructions: Y.length > 0 ? Y.join(`

`) : undefined,
    userDisplayMessage: I.length > 0 ? I.join(`
`) : undefined
  };
}