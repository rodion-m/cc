function VPB(A) {
  if (!M1().existsSync(A)) {
    return [];
  }
  try {
    let B = JSON.parse(M1().readFileSync(A, {
      encoding: "utf-8"
    }));
    return Ae.parse(B);
  } catch (B) {
    w1(B instanceof Error ? B : new Error(String(B)));
    return [];
  }
}