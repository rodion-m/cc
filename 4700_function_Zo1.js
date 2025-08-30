function Zo1(A, B) {
  return A.issues.map(Q => {
    let Z = Q.path.join(".");
    let G = Q.message;
    let Y;
    let I;
    let W;
    let J;
    if (SFA(Q)) {
      I = Q.options.map(F => String(F));
      J = Q.received;
    } else if (PFA(Q)) {
      W = String(Q.expected);
      J = Q.received;
    } else if (TFA(Q)) {
      W = Q.expected;
      J = Q.received;
    } else if (jFA(Q)) {
      W = String(Q.minimum);
    } else if (Q.code === "custom" && "params" in Q) {
      J = Q.params.received;
    }
    let X = nXA({
      path: Z,
      code: Q.code,
      expected: W,
      received: J,
      enumValues: I,
      message: Q.message,
      value: J
    });
    if (PFA(Q)) {
      Y = `"${Q.expected}"`;
      G = `"${Q.received}" is not valid. Expected: ${Y}`;
    } else if (SFA(Q)) {
      Y = I?.map(F => `"${F}"`).join(", ");
      G = `"${Q.received}" is not valid. Expected one of: ${Y}`;
    } else if (TFA(Q)) {
      if (Q.expected === "object" && Q.received === "null" && Z === "") {
        G = "Invalid or malformed JSON";
      } else {
        G = `Expected ${Q.expected}, but received ${Q.received}`;
      }
    } else if (HY9(Q)) {
      let F = Q.keys.join(", ");
      G = `Unrecognized field${Q.keys.length > 1 ? "s" : ""}: ${F}`;
    } else if (jFA(Q)) {
      G = `Number must be greater than or equal to ${Q.minimum}`;
      Y = String(Q.minimum);
    }
    return {
      file: B,
      path: Z,
      message: G,
      expected: Y,
      invalidValue: J,
      suggestion: X?.suggestion,
      docLink: X?.docLink
    };
  });
}