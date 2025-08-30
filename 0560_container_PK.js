class PK extends Error {
  get errors() {
    return this.issues;
  }
  constructor(A) {
    super();
    this.issues = [];
    this.addIssue = Q => {
      this.issues = [...this.issues, Q];
    };
    this.addIssues = (Q = []) => {
      this.issues = [...this.issues, ...Q];
    };
    let B = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, B);
    } else {
      this.__proto__ = B;
    }
    this.name = "ZodError";
    this.issues = A;
  }
  format(A) {
    let B = A || function (G) {
      return G.message;
    };
    let Q = {
      _errors: []
    };
    let Z = G => {
      for (let Y of G.issues) {
        if (Y.code === "invalid_union") {
          Y.unionErrors.map(Z);
        } else if (Y.code === "invalid_return_type") {
          Z(Y.returnTypeError);
        } else if (Y.code === "invalid_arguments") {
          Z(Y.argumentsError);
        } else if (Y.path.length === 0) {
          Q._errors.push(B(Y));
        } else {
          let I = Q;
          let W = 0;
          while (W < Y.path.length) {
            let J = Y.path[W];
            if (W !== Y.path.length - 1) {
              I[J] = I[J] || {
                _errors: []
              };
            } else {
              I[J] = I[J] || {
                _errors: []
              };
              I[J]._errors.push(B(Y));
            }
            I = I[J];
            W++;
          }
        }
      }
    };
    Z(this);
    return Q;
  }
  static assert(A) {
    if (!(A instanceof PK)) {
      throw new Error(`Not a ZodError: ${A}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, J6.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(A = B => B.message) {
    let B = {};
    let Q = [];
    for (let Z of this.issues) {
      if (Z.path.length > 0) {
        let G = Z.path[0];
        B[G] = B[G] || [];
        B[G].push(A(Z));
      } else {
        Q.push(A(Z));
      }
    }
    return {
      formErrors: Q,
      fieldErrors: B
    };
  }
  get formErrors() {
    return this.flatten();
  }
}