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