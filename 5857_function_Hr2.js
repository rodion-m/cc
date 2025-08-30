async function Hr2(A) {
  if (A.startsWith("<local-command-stdout>")) {
    return;
  }
  try {
    let Q = (await mW({
      systemPrompt: ["Analyze if this message indicates a new conversation topic. If it does, extract a 2-3 word title that captures the new topic. Format your response as a JSON object with two fields: 'isNewTopic' (boolean) and 'title' (string, or null if isNewTopic is false). Only include these fields, no other text."],
      userPrompt: A,
      enablePromptCaching: false,
      isNonInteractiveSession: false,
      promptCategory: "terminal_title"
    })).message.content.filter(G => G.type === "text").map(G => G.text).join("");
    let Z = S3(Q);
    if (Z && typeof Z === "object" && "isNewTopic" in Z && "title" in Z) {
      if (Z.isNewTopic && Z.title) {
        uK0(Z.title);
      }
    }
  } catch (B) {
    w1(B);
  }
}