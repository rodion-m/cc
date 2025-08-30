function KM5({
  args: A,
  onDone: B
}) {
  Ru().then(Q => {
    let Z = VM5(A, Q);
    if (!Z) {
      B(`Invalid output style: ${A}`);
      return;
    }
    y4("localSettings", {
      outputStyle: Z
    });
    B(`Set output style to ${o1.bold(Z)}`);
  });
  return null;
}