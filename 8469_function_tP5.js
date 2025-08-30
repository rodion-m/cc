async function tP5(A) {
  try {
    let B = `${oP5}

Here is the session description:
<description>${A}</description>

Please generate a title for this session.
`;
    let Q = "<title>";
    let G = (await mW({
      systemPrompt: [],
      userPrompt: B,
      assistantPrompt: "<title>",
      signal: new AbortController().signal,
      isNonInteractiveSession: true,
      temperature: 0,
      promptCategory: "title_generation"
    })).message.content[0];
    if (G?.type === "text") {
      let I = G.text.trim();
      if (I.startsWith("<title>")) {
        I = I.slice(7);
      }
      if (I.endsWith("</title>")) {
        I = I.slice(0, -8);
      }
      return I.trim();
    }
  } catch (B) {
    zA(`Error generating title: ${B}`);
  }
  if (A.length > 75) {
    return A.slice(0, 75) + "…";
  } else {
    return A;
  }
}