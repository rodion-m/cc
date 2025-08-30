function NF5(A) {
  let B = ZS(A);
  if (B.length === 0) {
    return null;
  }
  return l11({
    type: "todo",
    content: B,
    itemCount: B.length,
    context: "post-compact"
  });
}