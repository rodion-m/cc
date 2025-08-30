function sF5(A, B, Q, Z) {
  let G = p11(B);
  let Y = p11(Q);
  let I = encodeURIComponent(`**Bug Description**
${Y}

**Environment Info**
- Platform: ${dA.platform}
- Terminal: ${dA.terminal}
- Version: ${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION || "unknown"}
- Feedback ID: ${A}

**Errors**
\`\`\`json
`);
  let W = encodeURIComponent("\n```\n");
  let J = encodeURIComponent(`
**Note:** Error logs were truncated.
`);
  let X = JSON.stringify(Z);
  let F = encodeURIComponent(X);
  let V = `${pPB}/new?title=${encodeURIComponent(G)}&labels=user-reported,bug&body=`;
  let K = aF5 - V.length - I.length - W.length - J.length;
  let H = "";
  if (F.length <= K) {
    H = I + F + W;
  } else {
    let z = F.substring(0, K);
    H = I + z + W + J;
  }
  return `${pPB}/new?title=${encodeURIComponent(G)}&body=${H}&labels=user-reported,bug`;
}