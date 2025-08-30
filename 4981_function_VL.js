function VL(A) {
  let B = A.toLowerCase().trim();
  if (wA2(B)) {
    switch (B) {
      case "sonnet[1m]":
        return Cq1() + "[1m]";
      case "sonnet":
        return Cq1();
      case "opusplan":
      case "opus":
        return DA2();
      case "haiku":
        return tX().haiku35;
      case "bobcat-latest":
        return B;
    }
  }
  return B;
}