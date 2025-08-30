class F4 extends LQ {
  constructor(A, B, Q, Z) {
    super(`${F4.makeMessage(A, B, Q)}`);
    this.status = A;
    this.headers = Z;
    this.requestID = Z?.get("request-id");
    this.error = B;
  }
  static makeMessage(A, B, Q) {
    let Z = B?.message ? typeof B.message === "string" ? B.message : JSON.stringify(B.message) : B ? JSON.stringify(B) : Q;
    if (A && Z) {
      return `${A} ${Z}`;
    }
    if (A) {
      return `${A} status code (no body)`;
    }
    if (Z) {
      return Z;
    }
    return "(no status code or body)";
  }
  static generate(A, B, Q, Z) {
    if (!A || !Z) {
      return new Jw({
        message: Q,
        cause: $71(B)
      });
    }
    let G = B;
    if (A === 400) {
      return new w71(A, G, Q, Z);
    }
    if (A === 401) {
      return new q71(A, G, Q, Z);
    }
    if (A === 403) {
      return new N71(A, G, Q, Z);
    }
    if (A === 404) {
      return new L71(A, G, Q, Z);
    }
    if (A === 409) {
      return new M71(A, G, Q, Z);
    }
    if (A === 422) {
      return new O71(A, G, Q, Z);
    }
    if (A === 429) {
      return new R71(A, G, Q, Z);
    }
    if (A >= 500) {
      return new T71(A, G, Q, Z);
    }
    return new F4(A, G, Q, Z);
  }
}