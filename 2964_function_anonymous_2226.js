yT5 => {
  var {
    InvalidArgumentError: ST5
  } = NW1();
  class GlB {
    constructor(A, B) {
      this.description = B || "";
      this.variadic = false;
      this.parseArg = undefined;
      this.defaultValue = undefined;
      this.defaultValueDescription = undefined;
      this.argChoices = undefined;
      switch (A[0]) {
        case "<":
          this.required = true;
          this._name = A.slice(1, -1);
          break;
        case "[":
          this.required = false;
          this._name = A.slice(1, -1);
          break;
        default:
          this.required = true;
          this._name = A;
          break;
      }
      if (this._name.length > 3 && this._name.slice(-3) === "...") {
        this.variadic = true;
        this._name = this._name.slice(0, -3);
      }
    }
    name() {
      return this._name;
    }
    _concatValue(A, B) {
      if (B === this.defaultValue || !Array.isArray(B)) {
        return [A];
      }
      return B.concat(A);
    }
    default(A, B) {
      this.defaultValue = A;
      this.defaultValueDescription = B;
      return this;
    }
    argParser(A) {
      this.parseArg = A;
      return this;
    }
    choices(A) {
      this.argChoices = A.slice();
      this.parseArg = (B, Q) => {
        if (!this.argChoices.includes(B)) {
          throw new ST5(`Allowed choices are ${this.argChoices.join(", ")}.`);
        }
        if (this.variadic) {
          return this._concatValue(B, Q);
        }
        return B;
      };
      return this;
    }
    argRequired() {
      this.required = true;
      return this;
    }
    argOptional() {
      this.required = false;
      return this;
    }
  }
  function jT5(A) {
    let B = A.name() + (A.variadic === true ? "..." : "");
    if (A.required) {
      return "<" + B + ">";
    } else {
      return "[" + B + "]";
    }
  }
  yT5.Argument = GlB;
  yT5.humanReadableArgName = jT5;
}