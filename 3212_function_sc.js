function sc(A, B, Q, Z, G) {
  Error.call(this);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(this, this.constructor);
  } else {
    this.stack = new Error().stack;
  }
  this.message = A;
  this.name = "AxiosError";
  if (B) {
    this.code = B;
  }
  if (Q) {
    this.config = Q;
  }
  if (Z) {
    this.request = Z;
  }
  if (G) {
    this.response = G;
    this.status = G.status ? G.status : null;
  }
}