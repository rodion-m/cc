function tn4(A, B) {
  let Q = Array.from(new Set(B));
  switch (A) {
    case "allowedTools":
      if (Q.length > 0) {
        return Q;
      } else {
        return ["git diff:*"];
      }
    case "ignorePatterns":
      if (Q.length > 0) {
        return Q.map(Z => `Read(${Z})`);
      } else {
        return ["Read(secrets.env)"];
      }
  }
}