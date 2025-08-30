function z5({
  result: A,
  verbose: B
}) {
  let Q;
  if (typeof A !== "string") {
    Q = "Error";
  } else {
    let Y = (T4(A, "tool_use_error") ?? A).trim();
    if (!B && Y.includes("InputValidationError: ")) {
      Q = "Invalid tool parameters";
    } else if (Y.startsWith("Error: ")) {
      Q = Y;
    } else {
      Q = `Error: ${Y}`;
    }
  }
  let Z = Q.split(`
`).length - mK0;
  return jP.createElement(jA, null, jP.createElement(k, {
    flexDirection: "column"
  }, jP.createElement(O, {
    color: "error"
  }, yj1(B ? Q : Q.split(`
`).slice(0, mK0).join(`
`))), !B && Q.split(`
`).length > mK0 && jP.createElement(O, {
    color: "secondaryText"
  }, "… +", Z, " ", Z === 1 ? "line" : "lines", " (", o1.bold("ctrl+r"), " to see all)")));
}