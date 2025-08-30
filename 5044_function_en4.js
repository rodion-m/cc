function en4(A, B) {
  let Q = tn4(A, B);
  switch (A) {
    case "allowedTools":
      return {
        permissions: {
          allow: Q
        }
      };
    case "ignorePatterns":
      return {
        permissions: {
          deny: Q
        }
      };
  }
}