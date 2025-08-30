async function QgB(A, B, Q, Z) {
  let G = Ar2(B, A);
  let Y = await mW({
    systemPrompt: [],
    userPrompt: G,
    isNonInteractiveSession: Z,
    signal: Q,
    promptCategory: "web_fetch_apply"
  });
  if (Q.aborted) {
    throw new uF();
  }
  let {
    content: I
  } = Y.message;
  if (I.length > 0) {
    let W = I[0];
    if ("text" in W) {
      return W.text;
    }
  }
  return "No response from model";
}