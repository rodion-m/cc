async function sN5(A, B, Q, Z, G, Y, I, W, J, X, F, V) {
  let K = null;
  let H = [];
  if (typeof A === "string") {
    K = A;
  } else if (A.length > 0) {
    let w = A[A.length - 1];
    if (w?.type === "text") {
      K = w.text;
      H = [...A.slice(0, -1)];
    } else {
      H = A;
    }
  }
  if (K === null && B !== "prompt") {
    throw new Error(`Mode: ${B} requires a string input.`);
  }
  let z = Y ? Object.values(Y).filter(w => w.type === "image").map(w => ({
    type: "image",
    source: {
      type: "base64",
      media_type: w.mediaType || "image/png",
      data: w.content
    }
  })) : [];
  let C = K !== null && (B !== "prompt" || !K.startsWith("/")) ? await eH0(SY1(K, G, I ?? null, [], X)) : [];
  if (K !== null && B === "bash") {
    return await rN5(K, H, C, G, Z, Q, J);
  }
  if (K !== null && B === "memorySelect" && W) {
    return oN5(K, H, C, G, W);
  }
  if (K !== null && K.startsWith("/")) {
    return await tN5(K, H, z, C, G, Q, Z, J, F, V);
  }
  return eN5(A, z, C, Q, J, F);
}