function mcB(A, B, Q, Z, G) {
  s0(async (Y, I) => {
    if (I.ctrl && Y === "r") {
      B(W => W === "transcript" ? "prompt" : "transcript");
      Q(W => W + 1);
      Z(false);
      await G();
    }
    if (I.ctrl && Y === "e" && A === "transcript") {
      Z(W => !W);
      Q(W => W + 1);
      await G();
    }
    if (I.ctrl && Y === "c" && A === "transcript" || I.escape && A === "transcript") {
      B("prompt");
      Q(W => W + 1);
      Z(false);
      await G();
    }
  });
}