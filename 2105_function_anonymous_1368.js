(vy8, WM2) => {
  var T81 = Symbol("SemVer ANY");
  class JO1 {
    static get ANY() {
      return T81;
    }
    constructor(A, B) {
      B = QM2(B);
      if (A instanceof JO1) {
        if (A.loose === !!B.loose) {
          return A;
        } else {
          A = A.value;
        }
      }
      A = A.trim().split(/\s+/).join(" ");
      uY0("comparator", A, B);
      this.options = B;
      this.loose = !!B.loose;
      this.parse(A);
      if (this.semver === T81) {
        this.value = "";
      } else {
        this.value = this.operator + this.semver.version;
      }
      uY0("comp", this);
    }
    parse(A) {
      let B = this.options.loose ? ZM2[GM2.COMPARATORLOOSE] : ZM2[GM2.COMPARATOR];
      let Q = A.match(B);
      if (!Q) {
        throw new TypeError(`Invalid comparator: ${A}`);
      }
      this.operator = Q[1] !== undefined ? Q[1] : "";
      if (this.operator === "=") {
        this.operator = "";
      }
      if (!Q[2]) {
        this.semver = T81;
      } else {
        this.semver = new YM2(Q[2], this.options.loose);
      }
    }
    toString() {
      return this.value;
    }
    test(A) {
      uY0("Comparator.test", A, this.options.loose);
      if (this.semver === T81 || A === T81) {
        return true;
      }
      if (typeof A === "string") {
        try {
          A = new YM2(A, this.options);
        } catch (B) {
          return false;
        }
      }
      return gY0(A, this.operator, this.semver, this.options);
    }
    intersects(A, B) {
      if (!(A instanceof JO1)) {
        throw new TypeError("a Comparator is required");
      }
      if (this.operator === "") {
        if (this.value === "") {
          return true;
        }
        return new IM2(A.value, B).test(this.value);
      } else if (A.operator === "") {
        if (A.value === "") {
          return true;
        }
        return new IM2(this.value, B).test(A.semver);
      }
      B = QM2(B);
      if (B.includePrerelease && (this.value === "<0.0.0-0" || A.value === "<0.0.0-0")) {
        return false;
      }
      if (!B.includePrerelease && (this.value.startsWith("<0.0.0") || A.value.startsWith("<0.0.0"))) {
        return false;
      }
      if (this.operator.startsWith(">") && A.operator.startsWith(">")) {
        return true;
      }
      if (this.operator.startsWith("<") && A.operator.startsWith("<")) {
        return true;
      }
      if (this.semver.version === A.semver.version && this.operator.includes("=") && A.operator.includes("=")) {
        return true;
      }
      if (gY0(this.semver, "<", A.semver, B) && this.operator.startsWith(">") && A.operator.startsWith("<")) {
        return true;
      }
      if (gY0(this.semver, ">", A.semver, B) && this.operator.startsWith("<") && A.operator.startsWith(">")) {
        return true;
      }
      return false;
    }
  }
  WM2.exports = JO1;
  var QM2 = eM1();
  var {
    safeRe: ZM2,
    t: GM2
  } = $o();
  var gY0 = bY0();
  var uY0 = N81();
  var YM2 = IF();
  var IM2 = wU();
}