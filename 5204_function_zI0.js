function zI0(A, B, Q = {}) {
  let {
    position: Z = "end",
    space: G = false,
    preferTruncationOnSpace: Y = false
  } = Q;
  let {
    truncationCharacter: I = "…"
  } = Q;
  if (typeof A !== "string") {
    throw new TypeError(`Expected \`input\` to be a string, got ${typeof A}`);
  }
  if (typeof B !== "number") {
    throw new TypeError(`Expected \`columns\` to be a number, got ${typeof B}`);
  }
  if (B < 1) {
    return "";
  }
  if (B === 1) {
    return I;
  }
  let W = B3(A);
  if (W <= B) {
    return A;
  }
  if (Z === "start") {
    if (Y) {
      let J = aO1(A, W - B + 1, true);
      return I + fL(A, J, W).trim();
    }
    if (G === true) {
      I += " ";
    }
    return I + fL(A, W - B + B3(I), W);
  }
  if (Z === "middle") {
    if (G === true) {
      I = ` ${I} `;
    }
    let J = Math.floor(B / 2);
    if (Y) {
      let X = aO1(A, J);
      let F = aO1(A, W - (B - J) + 1, true);
      return fL(A, 0, X) + I + fL(A, F, W).trim();
    }
    return fL(A, 0, J) + I + fL(A, W - (B - J) + B3(I), W);
  }
  if (Z === "end") {
    if (Y) {
      let J = aO1(A, B - 1);
      return fL(A, 0, J) + I;
    }
    if (G === true) {
      I = ` ${I}`;
    }
    return fL(A, 0, B - B3(I)) + I;
  }
  throw new Error(`Expected \`options.position\` to be either \`start\`, \`middle\` or \`end\`, got ${Z}`);
}