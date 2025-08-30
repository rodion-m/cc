class IlB {
    constructor(A, B) {
      this.flags = A;
      this.description = B || "";
      this.required = A.includes("<");
      this.optional = A.includes("[");
      this.variadic = /\w\.\.\.[>\]]$/.test(A);
      this.mandatory = false;
      let Q = gT5(A);
      this.short = Q.shortFlag;
      this.long = Q.longFlag;
      this.negate = false;
      if (this.long) {
        this.negate = this.long.startsWith("--no-");
      }
      this.defaultValue = undefined;
      this.defaultValueDescription = undefined;
      this.presetArg = undefined;
      this.envVar = undefined;
      this.parseArg = undefined;
      this.hidden = false;
      this.argChoices = undefined;
      this.conflictsWith = [];
      this.implied = undefined;
    }
    default(A, B) {
      this.defaultValue = A;
      this.defaultValueDescription = B;
      return this;
    }
    preset(A) {
      this.presetArg = A;
      return this;
    }
    conflicts(A) {
      this.conflictsWith = this.conflictsWith.concat(A);
      return this;
    }
    implies(A) {
      let B = A;
      if (typeof A === "string") {
        B = {
          [A]: true
        };
      }
      this.implied = Object.assign(this.implied || {}, B);
      return this;
    }
    env(A) {
      this.envVar = A;
      return this;
    }
    argParser(A) {
      this.parseArg = A;
      return this;
    }
    makeOptionMandatory(A = true) {
      this.mandatory = !!A;
      return this;
    }
    hideHelp(A = true) {
      this.hidden = !!A;
      return this;
    }
    _concatValue(A, B) {
      if (B === this.defaultValue || !Array.isArray(B)) {
        return [A];
      }
      return B.concat(A);
    }
    choices(A) {
      this.argChoices = A.slice();
      this.parseArg = (B, Q) => {
        if (!this.argChoices.includes(B)) {
          throw new fT5(`Allowed choices are ${this.argChoices.join(", ")}.`);
        }
        if (this.variadic) {
          return this._concatValue(B, Q);
        }
        return B;
      };
      return this;
    }
    name() {
      if (this.long) {
        return this.long.replace(/^--/, "");
      }
      return this.short.replace(/^-/, "");
    }
    attributeName() {
      return hT5(this.name().replace(/^no-/, ""));
    }
    is(A) {
      return this.short === A || this.long === A;
    }
    isBoolean() {
      return !this.required && !this.optional && !this.negate;
    }
  }