async function OP5(A) {
  if (!A.length) {
    throw new Error("Can't summarize empty conversation");
  }
  let B = [];
  let Q = 0;
  let Z = LP5();
  for (let X = A.length - 1; X >= 0; X--) {
    let F = A[X];
    if (!F) {
      continue;
    }
    let V = IX([F]);
    if (Q + V > Z) {
      break;
    }
    B.unshift(F);
    Q += V;
  }
  let G = B.length < A.length;
  x1(G ? `Summarizing last ${B.length} of ${A.length} messages (~${Q} tokens)` : `Summarizing all ${A.length} messages (~${Q} tokens)`);
  let Y = MP5(B);
  let W = [`Please write a 5-10 word title for the following conversation:

${G ? `[Last ${B.length} of ${A.length} messages]

` : ""}${Y}
`, "Respond with the title for the conversation and nothing else."];
  return (await mW({
    systemPrompt: [NP5],
    userPrompt: W.join(`
`),
    enablePromptCaching: true,
    isNonInteractiveSession: false,
    promptCategory: "summarize_convo"
  })).message.content.filter(X => X.type === "text").map(X => X.text).join("");
}