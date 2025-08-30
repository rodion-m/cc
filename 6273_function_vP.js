async function vP(A, B, Q) {
  try {
    let Z = GY();
    let G = await qw({
      maxRetries: 1,
      model: Z,
      isNonInteractiveSession: Q
    });
    let Y = t$(Z);
    return (await G.beta.messages.countTokens({
      model: o61(Z),
      messages: A.length > 0 ? A : [{
        role: "user",
        content: "foo"
      }],
      tools: B,
      ...(Y.length > 0 ? {
        betas: Y
      } : {})
    })).input_tokens;
  } catch (Z) {
    w1(Z);
    return null;
  }
}