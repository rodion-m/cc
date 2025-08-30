static assert(A) {
    if (!(A instanceof PK)) {
      throw new Error(`Not a ZodError: ${A}`);
    }
  }