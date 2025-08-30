(Xy8, JL2) => {
  var AO1 = N81();
  var {
    MAX_LENGTH: YL2,
    MAX_SAFE_INTEGER: BO1
  } = q81();
  var {
    safeRe: IL2,
    safeSrc: WL2,
    t: QO1
  } = $o();
  var xa4 = eM1();
  var {
    compareIdentifiers: wo
  } = _Y0();
  class Zw {
    constructor(A, B) {
      B = xa4(B);
      if (A instanceof Zw) {
        if (A.loose === !!B.loose && A.includePrerelease === !!B.includePrerelease) {
          return A;
        } else {
          A = A.version;
        }
      } else if (typeof A !== "string") {
        throw new TypeError(`Invalid version. Must be a string. Got type "${typeof A}".`);
      }
      if (A.length > YL2) {
        throw new TypeError(`version is longer than ${YL2} characters`);
      }
      AO1("SemVer", A, B);
      this.options = B;
      this.loose = !!B.loose;
      this.includePrerelease = !!B.includePrerelease;
      let Q = A.trim().match(B.loose ? IL2[QO1.LOOSE] : IL2[QO1.FULL]);
      if (!Q) {
        throw new TypeError(`Invalid Version: ${A}`);
      }
      this.raw = A;
      this.major = +Q[1];
      this.minor = +Q[2];
      this.patch = +Q[3];
      if (this.major > BO1 || this.major < 0) {
        throw new TypeError("Invalid major version");
      }
      if (this.minor > BO1 || this.minor < 0) {
        throw new TypeError("Invalid minor version");
      }
      if (this.patch > BO1 || this.patch < 0) {
        throw new TypeError("Invalid patch version");
      }
      if (!Q[4]) {
        this.prerelease = [];
      } else {
        this.prerelease = Q[4].split(".").map(Z => {
          if (/^[0-9]+$/.test(Z)) {
            let G = +Z;
            if (G >= 0 && G < BO1) {
              return G;
            }
          }
          return Z;
        });
      }
      this.build = Q[5] ? Q[5].split(".") : [];
      this.format();
    }
    format() {
      this.version = `${this.major}.${this.minor}.${this.patch}`;
      if (this.prerelease.length) {
        this.version += `-${this.prerelease.join(".")}`;
      }
      return this.version;
    }
    toString() {
      return this.version;
    }
    compare(A) {
      AO1("SemVer.compare", this.version, this.options, A);
      if (!(A instanceof Zw)) {
        if (typeof A === "string" && A === this.version) {
          return 0;
        }
        A = new Zw(A, this.options);
      }
      if (A.version === this.version) {
        return 0;
      }
      return this.compareMain(A) || this.comparePre(A);
    }
    compareMain(A) {
      if (!(A instanceof Zw)) {
        A = new Zw(A, this.options);
      }
      return wo(this.major, A.major) || wo(this.minor, A.minor) || wo(this.patch, A.patch);
    }
    comparePre(A) {
      if (!(A instanceof Zw)) {
        A = new Zw(A, this.options);
      }
      if (this.prerelease.length && !A.prerelease.length) {
        return -1;
      } else if (!this.prerelease.length && A.prerelease.length) {
        return 1;
      } else if (!this.prerelease.length && !A.prerelease.length) {
        return 0;
      }
      let B = 0;
      do {
        let Q = this.prerelease[B];
        let Z = A.prerelease[B];
        AO1("prerelease compare", B, Q, Z);
        if (Q === undefined && Z === undefined) {
          return 0;
        } else if (Z === undefined) {
          return 1;
        } else if (Q === undefined) {
          return -1;
        } else if (Q === Z) {
          continue;
        } else {
          return wo(Q, Z);
        }
      } while (++B);
    }
    compareBuild(A) {
      if (!(A instanceof Zw)) {
        A = new Zw(A, this.options);
      }
      let B = 0;
      do {
        let Q = this.build[B];
        let Z = A.build[B];
        AO1("build compare", B, Q, Z);
        if (Q === undefined && Z === undefined) {
          return 0;
        } else if (Z === undefined) {
          return 1;
        } else if (Q === undefined) {
          return -1;
        } else if (Q === Z) {
          continue;
        } else {
          return wo(Q, Z);
        }
      } while (++B);
    }
    inc(A, B, Q) {
      if (A.startsWith("pre")) {
        if (!B && Q === false) {
          throw new Error("invalid increment argument: identifier is empty");
        }
        if (B) {
          let Z = new RegExp(`^${this.options.loose ? WL2[QO1.PRERELEASELOOSE] : WL2[QO1.PRERELEASE]}$`);
          let G = `-${B}`.match(Z);
          if (!G || G[1] !== B) {
            throw new Error(`invalid identifier: ${B}`);
          }
        }
      }
      switch (A) {
        case "premajor":
          this.prerelease.length = 0;
          this.patch = 0;
          this.minor = 0;
          this.major++;
          this.inc("pre", B, Q);
          break;
        case "preminor":
          this.prerelease.length = 0;
          this.patch = 0;
          this.minor++;
          this.inc("pre", B, Q);
          break;
        case "prepatch":
          this.prerelease.length = 0;
          this.inc("patch", B, Q);
          this.inc("pre", B, Q);
          break;
        case "prerelease":
          if (this.prerelease.length === 0) {
            this.inc("patch", B, Q);
          }
          this.inc("pre", B, Q);
          break;
        case "release":
          if (this.prerelease.length === 0) {
            throw new Error(`version ${this.raw} is not a prerelease`);
          }
          this.prerelease.length = 0;
          break;
        case "major":
          if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
            this.major++;
          }
          this.minor = 0;
          this.patch = 0;
          this.prerelease = [];
          break;
        case "minor":
          if (this.patch !== 0 || this.prerelease.length === 0) {
            this.minor++;
          }
          this.patch = 0;
          this.prerelease = [];
          break;
        case "patch":
          if (this.prerelease.length === 0) {
            this.patch++;
          }
          this.prerelease = [];
          break;
        case "pre":
          {
            let Z = Number(Q) ? 1 : 0;
            if (this.prerelease.length === 0) {
              this.prerelease = [Z];
            } else {
              let G = this.prerelease.length;
              while (--G >= 0) {
                if (typeof this.prerelease[G] === "number") {
                  this.prerelease[G]++;
                  G = -2;
                }
              }
              if (G === -1) {
                if (B === this.prerelease.join(".") && Q === false) {
                  throw new Error("invalid increment argument: identifier already exists");
                }
                this.prerelease.push(Z);
              }
            }
            if (B) {
              let G = [B, Z];
              if (Q === false) {
                G = [B];
              }
              if (wo(this.prerelease[0], B) === 0) {
                if (isNaN(this.prerelease[1])) {
                  this.prerelease = G;
                }
              } else {
                this.prerelease = G;
              }
            }
            break;
          }
        default:
          throw new Error(`invalid increment argument: ${A}`);
      }
      this.raw = this.format();
      if (this.build.length) {
        this.raw += `+${this.build.join(".")}`;
      }
      return this;
    }
  }
  JL2.exports = Zw;
}