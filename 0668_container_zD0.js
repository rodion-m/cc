class zD0 extends Event {
  constructor(A, B) {
    super(A);
    this.code = (B == null ? undefined : B.code) ?? undefined;
    this.message = (B == null ? undefined : B.message) ?? undefined;
  }
  [Symbol.for("nodejs.util.inspect.custom")](A, B, Q) {
    return Q(x2B(this), B);
  }
  [Symbol.for("Deno.customInspect")](A, B) {
    return A(x2B(this), B);
  }
}