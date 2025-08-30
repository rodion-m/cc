uT5 => {
  var {
    InvalidArgumentError: fT5
  } = NW1();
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
  class WlB {
    constructor(A) {
      this.positiveOptions = new Map();
      this.negativeOptions = new Map();
      this.dualOptions = new Set();
      A.forEach(B => {
        if (B.negate) {
          this.negativeOptions.set(B.attributeName(), B);
        } else {
          this.positiveOptions.set(B.attributeName(), B);
        }
      });
      this.negativeOptions.forEach((B, Q) => {
        if (this.positiveOptions.has(Q)) {
          this.dualOptions.add(Q);
        }
      });
    }
    valueFromOption(A, B) {
      let Q = B.attributeName();
      if (!this.dualOptions.has(Q)) {
        return true;
      }
      let Z = this.negativeOptions.get(Q).presetArg;
      let G = Z !== undefined ? Z : false;
      return B.negate === (G === A);
    }
  }
  function hT5(A) {
    return A.split("-").reduce((B, Q) => {
      return B + Q[0].toUpperCase() + Q.slice(1);
    });
  }
  function gT5(A) {
    let B;
    let Q;
    let Z = A.split(/[ |,]+/);
    if (Z.length > 1 && !/^[[<]/.test(Z[1])) {
      B = Z.shift();
    }
    Q = Z.shift();
    if (!B && /^-[^-]$/.test(Q)) {
      B = Q;
      Q = undefined;
    }
    return {
      shortFlag: B,
      longFlag: Q
    };
  }
  uT5.Option = IlB;
  uT5.DualOptions = WlB;
}