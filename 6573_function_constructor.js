constructor(A, B) {
    super(A);
    this.code = (B == null ? undefined : B.code) ?? undefined;
    this.message = (B == null ? undefined : B.message) ?? undefined;
  }