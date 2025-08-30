(A, B, Q, Z) => {
  if (typeof bs1.emitWarning === "function") {
    bs1.emitWarning(A, B, Q, Z);
  } else {
    console.error(`[${Q}] ${B}: ${A}`);
  }
}