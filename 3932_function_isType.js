isType(A) {
    return this[`is${A}`]();
  }