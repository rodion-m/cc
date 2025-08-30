async function Z_1() {
  let A = await Xb6();
  if (V0().isQualifiedForDataSharing !== A) {
    PA({
      ...V0(),
      isQualifiedForDataSharing: A
    });
    Q_1 = false;
  }
  return A;
}