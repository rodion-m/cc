async function KuB(A, B, Q, Z = [], G = [], Y) {
  let I = await A.getPromptForCommand(B, Q);
  let W = [`<command-message>${A.userFacingName()} is ${A.progressMessage}…</command-message>`, `<command-name>/${A.userFacingName()}</command-name>`, B ? `<command-args>${B}</command-args>` : null].filter(Boolean).join(`
`);
  let J = so(A.allowedTools ?? []);
  let X = G.length > 0 || Z.length > 0 ? [...G, ...Z, ...I] : I;
  let F = av([sA({
    content: X
  })]);
  let V = await eH0(SY1(I.filter(K => K.type === "text").map(K => K.text).join(" "), Q, null, [], Q.messages));
  return {
    messages: [sA({
      content: W,
      autocheckpoint: Y
    }), sA({
      content: X,
      isMeta: true
    }), ...V, ...(J.length ? [l11({
      type: "command_permissions",
      allowedTools: J
    })] : [])],
    shouldQuery: true,
    allowedTools: J,
    maxThinkingTokens: F > 0 ? F : undefined,
    model: A.useSmallFastModel ? HT() : A.model,
    command: A
  };
}