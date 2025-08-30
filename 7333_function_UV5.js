async function UV5(A, B) {
  let Q = A.filter(Z => Z.isMcp);
  if (Q.length === 0) {
    return null;
  }
  try {
    let {
      mcpToolTokens: Z,
      mcpToolDetails: G
    } = await tN0(A, B);
    if (Z <= n11) {
      return null;
    }
    let Y = new Map();
    for (let J of G) {
      let F = J.name.split("__")[1] || "unknown";
      let V = Y.get(F) || {
        count: 0,
        tokens: 0
      };
      Y.set(F, {
        count: V.count + 1,
        tokens: V.tokens + J.tokens
      });
    }
    let I = Array.from(Y.entries()).sort((J, X) => X[1].tokens - J[1].tokens);
    let W = I.slice(0, 5).map(([J, X]) => `${J}: ${X.count} tools (~${X.tokens.toLocaleString()} tokens)`);
    if (I.length > 5) {
      W.push(`(${I.length - 5} more servers)`);
    }
    return {
      type: "mcp_tools",
      severity: "warning",
      message: `Large MCP tools context (~${Z.toLocaleString()} tokens > ${n11.toLocaleString()})`,
      details: W,
      currentValue: Z,
      threshold: n11
    };
  } catch (Z) {
    let G = Q.reduce((Y, I) => {
      let W = (I.name?.length || 0) + I.description.length;
      return Y + f3(W.toString());
    }, 0);
    if (G <= n11) {
      return null;
    }
    return {
      type: "mcp_tools",
      severity: "warning",
      message: `Large MCP tools context (~${G.toLocaleString()} tokens estimated > ${n11.toLocaleString()})`,
      details: [`${Q.length} MCP tools detected (token count estimated)`],
      currentValue: G,
      threshold: n11
    };
  }
}