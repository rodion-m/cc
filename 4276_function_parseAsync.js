async parseAsync(A, B) {
    let Q = await this.safeParseAsync(A, B);
    if (Q.success) {
      return Q.data;
    }
    throw Q.error;
  }