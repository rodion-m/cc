function UQB(A) {
  if (A?.type === "assistant" && "usage" in A.message && (A.message.content[0]?.type !== "text" || !IC0.has(A.message.content[0].text)) && A.message.model !== "<synthetic>") {
    return A.message.usage;
  }
  return;
}