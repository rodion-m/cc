function zXA(A) {
  let B = `${KXA}T${HXA(A)}`;
  let Q = [];
  Q.push(A.local ? "Z?" : "Z");
  if (A.offset) {
    Q.push("([+-]\\d{2}:?\\d{2})");
  }
  B = `${B}(${Q.join("|")})`;
  return new RegExp(`^${B}$`);
}