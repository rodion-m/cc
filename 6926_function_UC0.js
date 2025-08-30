function UC0({
  model: A,
  messagesLength: B,
  temperature: Q,
  betas: Z,
  permissionMode: G,
  promptCategory: Y
}) {
  J1("tengu_api_query", {
    model: A,
    messagesLength: B,
    temperature: Q,
    provider: $N(),
    ...(Z?.length ? {
      betas: Z.join(",")
    } : {}),
    permissionMode: G,
    ...(Y ? {
      promptCategory: Y
    } : {}),
    ...CC0()
  });
}