function OmB(A) {
  let B;
  if (typeof Bun !== "undefined" && Bun.embeddedFiles?.length > 0) {
    B = "./ripgrep.node";
  } else {
    B = cM5(dM5(mM5(import.meta.url)), "ripgrep.node");
  }
  let {
    ripgrepMain: Q
  } = lM5(B);
  return Q(A);
}