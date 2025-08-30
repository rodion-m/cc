async function cQB(A, B) {
  if (B) {
    return true;
  }
  try {
    let Q = HT();
    let Z = t$(Q);
    await iZ1(() => qw({
      apiKey: A,
      maxRetries: 3,
      model: Q,
      isNonInteractiveSession: B
    }), async G => {
      let Y = [{
        role: "user",
        content: "test"
      }];
      await G.beta.messages.create({
        model: Q,
        max_tokens: 1,
        messages: Y,
        temperature: 0,
        ...(Z.length > 0 ? {
          betas: Z
        } : {}),
        metadata: aZ1(),
        ...OC0()
      });
      return true;
    }, {
      maxRetries: 2,
      showErrors: false,
      model: Q
    });
    return true;
  } catch (Q) {
    let Z = Q;
    if (Q instanceof gx) {
      Z = Q.originalError;
    }
    w1(Z);
    if (Z instanceof Error && Z.message.includes("{\"type\":\"error\",\"error\":{\"type\":\"authentication_error\",\"message\":\"invalid x-api-key\"}}")) {
      return false;
    }
    throw Z;
  }
}