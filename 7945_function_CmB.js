async function CmB(A, B) {
  let [Q, Z] = await Promise.all([wN(), wM5()]);
  let G = iVA(A);
  let Y = G ? `You are powered by the model named ${G}. The exact model ID is ${A}.` : `You are powered by the model ${A}.`;
  let I = B && B.length > 0 ? `Additional working directories: ${B.join(", ")}
` : "";
  let W = A.includes("claude-opus-4") || A.includes("claude-sonnet-4") ? `

Assistant knowledge cutoff is January 2025.` : "";
  let J = "";
  if (Q && Xm()) {
    try {
      let [X, F] = await Promise.all([iQ1(), rr1()]);
      if (X) {
        J += `Git remote URL: ${X}
`;
      }
      if (F) {
        J += `Git HEAD SHA: ${F}
`;
      }
    } catch {}
  }
  return `Here is useful information about the environment you are running in:
<env>
Working directory: ${BA()}
Is directory a git repo: ${Q ? "Yes" : "No"}
${J}${I}Platform: ${dA.platform}
OS Version: ${Z}
Today's date: ${new Date().toISOString().split("T")[0]}
</env>
${Y}${W}
`;
}