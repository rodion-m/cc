function _uB(A, B, Q) {
  let Z = [];
  let G = [];
  if (!A.agentType) {
    Z.push("Agent type is required");
  } else {
    let Y = VT0(A.agentType);
    if (Y) {
      Z.push(Y);
    }
    let I = Q.find(W => W.agentType === A.agentType && W.source !== A.source);
    if (I) {
      Z.push(`Agent type "${A.agentType}" already exists in ${WA1(I.source)}`);
    }
  }
  if (!A.whenToUse) {
    Z.push("Description (description) is required");
  } else if (A.whenToUse.length < 10) {
    G.push("Description should be more descriptive (at least 10 characters)");
  } else if (A.whenToUse.length > 5000) {
    G.push("Description is very long (over 5000 characters)");
  }
  if (!A.tools || !Array.isArray(A.tools)) {
    Z.push("Tools must be an array");
  } else {
    if (A.tools.length === 0) {
      G.push("No tools selected - agent will have very limited capabilities");
    }
    let Y = o01(A.tools, B, A.source || "userSettings");
    if (Y.invalidTools.length > 0) {
      Z.push(`Invalid tools: ${Y.invalidTools.join(", ")}`);
    }
    if (A.tools.includes("*")) {
      G.push("Agent has access to all tools");
    }
  }
  if (!A.systemPrompt) {
    Z.push("System prompt is required");
  } else if (A.systemPrompt.length < 20) {
    Z.push("System prompt is too short (minimum 20 characters)");
  } else if (A.systemPrompt.length > 10000) {
    G.push("System prompt is very long (over 10,000 characters)");
  }
  return {
    isValid: Z.length === 0,
    errors: Z,
    warnings: G
  };
}