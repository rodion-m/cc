A => {
  let B = s40(A);
  if (dZ() === "bedrock") {
    return B.filter(Q => !a40.has(Q));
  }
  return B;
}