async function bb6() {
  let A = HT();
  let B = await qw({
    maxRetries: 0,
    model: A,
    isNonInteractiveSession: false
  });
  let Q = [{
    role: "user",
    content: "quota"
  }];
  let Z = t$(A);
  return B.beta.messages.create({
    model: A,
    max_tokens: 1,
    messages: Q,
    metadata: aZ1(),
    ...(Z.length > 0 ? {
      betas: Z
    } : {})
  }).asResponse();
}