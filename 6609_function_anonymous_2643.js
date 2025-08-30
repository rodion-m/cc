(A, B) => {
  if (!URL.canParse(A)) {
    B.addIssue({
      code: h.ZodIssueCode.custom,
      message: "URL must be parseable",
      fatal: true
    });
    return h.NEVER;
  }
}