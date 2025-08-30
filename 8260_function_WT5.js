function WT5(A, B) {
  let Q = Object.keys(B).map(Number);
  let Z = Q.length > 0 ? Math.max(...Q) + 1 : 1;
  let {
    truncatedText: G,
    placeholderContent: Y
  } = yj2(A, Z);
  if (!Y) {
    return;
  }
  let I = {
    ...B,
    [Z]: {
      id: Z,
      type: "text",
      content: Y
    }
  };
  return {
    newInput: G,
    newPastedContents: I
  };
}