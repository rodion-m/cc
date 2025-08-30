async function yuB(A, B, Q, Z) {
  let G = Q.length > 0 ? `

IMPORTANT: The following identifiers already exist and must NOT be used: ${Q.join(", ")}` : "";
  let Y = `Create an agent configuration based on this request: "${A}".${G}
  Return ONLY the JSON object, no other text.`;
  let I = sA({
    content: Y
  });
  let W = await PV();
  let J = pZ1([I], W);
  let V = (await J_1(lI(J), [CL5], 0, [], Z || E4().signal, {
    getToolPermissionContext: () => rU(),
    model: B,
    prependCLISysprompt: true,
    toolChoice: undefined,
    isNonInteractiveSession: false,
    temperature: 0.3,
    promptCategory: "agent_creation"
  })).message.content.filter(H => H.type === "text").map(H => H.text).join(`
`);
  let K;
  try {
    K = JSON.parse(V.trim());
  } catch {
    let H = V.match(/\{[\s\S]*\}/);
    if (!H) {
      throw new Error("No JSON object found in response");
    }
    K = JSON.parse(H[0]);
  }
  if (!K.identifier || !K.whenToUse || !K.systemPrompt) {
    throw new Error("Invalid agent configuration generated");
  }
  J1("tengu_agent_definition_generated", {
    agent_identifier: K.identifier
  });
  return {
    identifier: K.identifier,
    whenToUse: K.whenToUse,
    systemPrompt: K.systemPrompt
  };
}