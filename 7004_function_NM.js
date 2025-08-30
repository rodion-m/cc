function NM({
  inputString: A,
  precedingInputBlocks: B
}) {
  if (B.length === 0) {
    return A;
  }
  return [...B, {
    text: A,
    type: "text"
  }];
}