function A9B({
  toolUse: A = false,
  hardcodedMessage: B = undefined
}) {
  let Q;
  if (B !== undefined) {
    Q = B;
  } else if (A) {
    Q = aU;
  } else {
    Q = ge;
  }
  return sA({
    content: [{
      type: "text",
      text: Q
    }]
  });
}