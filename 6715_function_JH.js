function JH(A) {
  if (!A) {
    return;
  }
  let B = A.find(Q => Q.type === "connected" && Q.name === "ide");
  if (B?.type === "connected") {
    return B;
  } else {
    return undefined;
  }
}