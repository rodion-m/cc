function GmB({
  message: A,
  isTranscriptMode: B
}) {
  if (!B || !A.timestamp || A.type !== "assistant" || !A.message.content.some(G => G.type === "text")) {
    return null;
  }
  let Z = new Date(A.timestamp).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  return UT0.default.createElement(k, {
    marginTop: 1,
    minWidth: Z.length
  }, UT0.default.createElement(O, {
    dimColor: true
  }, Z));
}