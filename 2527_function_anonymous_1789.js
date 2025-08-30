z7B => {
  Object.defineProperty(z7B, "__esModule", {
    value: true
  });
  z7B.isAttributeValue = z7B.isAttributeKey = z7B.sanitizeAttributes = undefined;
  var F7B = F9();
  function Nm6(A) {
    let B = {};
    if (typeof A !== "object" || A == null) {
      return B;
    }
    for (let [Q, Z] of Object.entries(A)) {
      if (!V7B(Q)) {
        F7B.diag.warn(`Invalid attribute key: ${Q}`);
        continue;
      }
      if (!K7B(Z)) {
        F7B.diag.warn(`Invalid attribute value set for key: ${Q}`);
        continue;
      }
      if (Array.isArray(Z)) {
        B[Q] = Z.slice();
      } else {
        B[Q] = Z;
      }
    }
    return B;
  }
  z7B.sanitizeAttributes = Nm6;
  function V7B(A) {
    return typeof A === "string" && A.length > 0;
  }
  z7B.isAttributeKey = V7B;
  function K7B(A) {
    if (A == null) {
      return true;
    }
    if (Array.isArray(A)) {
      return Lm6(A);
    }
    return H7B(A);
  }
  z7B.isAttributeValue = K7B;
  function Lm6(A) {
    let B;
    for (let Q of A) {
      if (Q == null) {
        continue;
      }
      if (!B) {
        if (H7B(Q)) {
          B = typeof Q;
          continue;
        }
        return false;
      }
      if (typeof Q === B) {
        continue;
      }
      return false;
    }
    return true;
  }
  function H7B(A) {
    switch (typeof A) {
      case "number":
      case "boolean":
      case "string":
        return true;
    }
    return false;
  }
}