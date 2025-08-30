async function MP0(A, B) {
  await eP5(B);
  if (!A) {
    throw new Error("No URL or session ID provided for teleport");
  }
  if (A.startsWith("http:") || A.startsWith("https:")) {
    return NP0(A, undefined, B);
  }
  return wP0(A, B);
}