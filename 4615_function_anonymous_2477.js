(A, B) => {
  let Q = aG9(A);
  if (!Q.valid) {
    let Z = Q.error;
    if (Q.suggestion) {
      Z += `. ${Q.suggestion}`;
    }
    if (Q.examples && Q.examples.length > 0) {
      Z += `. Examples: ${Q.examples.join(", ")}`;
    }
    B.addIssue({
      code: h.ZodIssueCode.custom,
      message: Z,
      params: {
        received: A
      }
    });
  }
}