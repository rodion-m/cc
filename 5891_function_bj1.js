function bj1(A, B = true) {
  if (cK0(A) || mq6(A)) {
    let Z = `'${A.replace(/'/g, `'"'"'`)}'`;
    if (cK0(A)) {
      return Z;
    }
    if (B) {
      return `${Z} < /dev/null`;
    } else {
      return Z;
    }
  }
  if (B) {
    return dK0.default.quote([A, "<", "/dev/null"]);
  }
  return dK0.default.quote([A]);
}