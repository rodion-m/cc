async function mW({
  systemPrompt: A = [],
  userPrompt: B,
  assistantPrompt: Q,
  enablePromptCaching: Z = false,
  signal: G,
  isNonInteractiveSession: Y,
  temperature: I = 0,
  promptCategory: W
}) {
  return (await WC0([sA({
    content: A.map(X => ({
      type: "text",
      text: X
    }))
  }), sA({
    content: B
  })], async () => {
    return [await xb6({
      systemPrompt: A,
      userPrompt: B,
      assistantPrompt: Q,
      signal: G,
      isNonInteractiveSession: Y,
      temperature: I,
      enablePromptCaching: Z,
      promptCategory: W
    })];
  }))[0];
}