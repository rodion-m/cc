(GK8, i$A) => {
  var {
    buildOptions: D$9
  } = y$A();
  var C$9 = d$A();
  var {
    prettify: U$9
  } = l$A();
  var E$9 = Je1();
  class p$A {
    constructor(A) {
      this.externalEntities = {};
      this.options = D$9(A);
    }
    parse(A, B) {
      if (typeof A === "string") ;else if (A.toString) {
        A = A.toString();
      } else {
        throw new Error("XML data is accepted in String or Bytes[] form.");
      }
      if (B) {
        if (B === true) {
          B = {};
        }
        let G = E$9.validate(A, B);
        if (G !== true) {
          throw Error(`${G.err.msg}:${G.err.line}:${G.err.col}`);
        }
      }
      let Q = new C$9(this.options);
      Q.addExternalEntities(this.externalEntities);
      let Z = Q.parseXml(A);
      if (this.options.preserveOrder || Z === undefined) {
        return Z;
      } else {
        return U$9(Z, this.options);
      }
    }
    addEntity(A, B) {
      if (B.indexOf("&") !== -1) {
        throw new Error("Entity value can't have '&'");
      } else if (A.indexOf("&") !== -1 || A.indexOf(";") !== -1) {
        throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
      } else if (B === "&") {
        throw new Error("An entity with value '&' is not permitted");
      } else {
        this.externalEntities[A] = B;
      }
    }
  }
  i$A.exports = p$A;
}