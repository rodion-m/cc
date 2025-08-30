(WU8, ihA) => {
  var {
    defineProperty: hE1,
    getOwnPropertyDescriptor: fa9,
    getOwnPropertyNames: ha9
  } = Object;
  var ga9 = Object.prototype.hasOwnProperty;
  var fK = (A, B) => hE1(A, "name", {
    value: B,
    configurable: true
  });
  var ua9 = (A, B) => {
    for (var Q in B) {
      hE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ma9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ha9(B)) {
        if (!ga9.call(A, G) && G !== Q) {
          hE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = fa9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var da9 = A => ma9(hE1({}, "__esModule", {
    value: true
  }), A);
  var dhA = {};
  ua9(dhA, {
    _toBool: () => la9,
    _toNum: () => pa9,
    _toStr: () => ca9,
    awsExpectUnion: () => na9,
    loadRestJsonErrorCode: () => ra9,
    loadRestXmlErrorCode: () => As9,
    parseJsonBody: () => lhA,
    parseJsonErrorBody: () => sa9,
    parseXmlBody: () => phA,
    parseXmlErrorBody: () => ea9
  });
  ihA.exports = da9(dhA);
  var ca9 = fK(A => {
    if (A == null) {
      return A;
    }
    if (typeof A === "number" || typeof A === "bigint") {
      let B = new Error(`Received number ${A} where a string was expected.`);
      B.name = "Warning";
      console.warn(B);
      return String(A);
    }
    if (typeof A === "boolean") {
      let B = new Error(`Received boolean ${A} where a string was expected.`);
      B.name = "Warning";
      console.warn(B);
      return String(A);
    }
    return A;
  }, "_toStr");
  var la9 = fK(A => {
    if (A == null) {
      return A;
    }
    if (typeof A === "string") {
      let B = A.toLowerCase();
      if (A !== "" && B !== "false" && B !== "true") {
        let Q = new Error(`Received string "${A}" where a boolean was expected.`);
        Q.name = "Warning";
        console.warn(Q);
      }
      return A !== "" && B !== "false";
    }
    return A;
  }, "_toBool");
  var pa9 = fK(A => {
    if (A == null) {
      return A;
    }
    if (typeof A === "string") {
      let B = Number(A);
      if (B.toString() !== A) {
        let Q = new Error(`Received string "${A}" where a number was expected.`);
        Q.name = "Warning";
        console.warn(Q);
        return A;
      }
      return B;
    }
    return A;
  }, "_toNum");
  var ia9 = fE1();
  var na9 = fK(A => {
    if (A == null) {
      return;
    }
    if (typeof A === "object" && "__type" in A) {
      delete A.__type;
    }
    return ia9.expectUnion(A);
  }, "awsExpectUnion");
  var aa9 = fE1();
  var chA = fK((A, B) => aa9.collectBody(A, B).then(Q => B.utf8Encoder(Q)), "collectBodyString");
  var lhA = fK((A, B) => chA(A, B).then(Q => {
    if (Q.length) {
      try {
        return JSON.parse(Q);
      } catch (Z) {
        if (Z?.name === "SyntaxError") {
          Object.defineProperty(Z, "$responseBodyText", {
            value: Q
          });
        }
        throw Z;
      }
    }
    return {};
  }), "parseJsonBody");
  var sa9 = fK(async (A, B) => {
    let Q = await lhA(A, B);
    Q.message = Q.message ?? Q.Message;
    return Q;
  }, "parseJsonErrorBody");
  var ra9 = fK((A, B) => {
    let Q = fK((Y, I) => Object.keys(Y).find(W => W.toLowerCase() === I.toLowerCase()), "findKey");
    let Z = fK(Y => {
      let I = Y;
      if (typeof I === "number") {
        I = I.toString();
      }
      if (I.indexOf(",") >= 0) {
        I = I.split(",")[0];
      }
      if (I.indexOf(":") >= 0) {
        I = I.split(":")[0];
      }
      if (I.indexOf("#") >= 0) {
        I = I.split("#")[1];
      }
      return I;
    }, "sanitizeErrorCode");
    let G = Q(A.headers, "x-amzn-errortype");
    if (G !== undefined) {
      return Z(A.headers[G]);
    }
    if (B.code !== undefined) {
      return Z(B.code);
    }
    if (B.__type !== undefined) {
      return Z(B.__type);
    }
  }, "loadRestJsonErrorCode");
  var oa9 = fE1();
  var ta9 = jN();
  var phA = fK((A, B) => chA(A, B).then(Q => {
    if (Q.length) {
      let Z = new ta9.XMLParser({
        attributeNamePrefix: "",
        htmlEntities: true,
        ignoreAttributes: false,
        ignoreDeclaration: true,
        parseTagValue: false,
        trimValues: false,
        tagValueProcessor: fK((J, X) => X.trim() === "" && X.includes(`
`) ? "" : undefined, "tagValueProcessor")
      });
      Z.addEntity("#xD", "\r");
      Z.addEntity("#10", `
`);
      let G;
      try {
        G = Z.parse(Q, true);
      } catch (J) {
        if (J && typeof J === "object") {
          Object.defineProperty(J, "$responseBodyText", {
            value: Q
          });
        }
        throw J;
      }
      let Y = "#text";
      let I = Object.keys(G)[0];
      let W = G[I];
      if (W[Y]) {
        W[I] = W[Y];
        delete W[Y];
      }
      return oa9.getValueFromTextNode(W);
    }
    return {};
  }), "parseXmlBody");
  var ea9 = fK(async (A, B) => {
    let Q = await phA(A, B);
    if (Q.Error) {
      Q.Error.message = Q.Error.message ?? Q.Error.Message;
    }
    return Q;
  }, "parseXmlErrorBody");
  var As9 = fK((A, B) => {
    if (B?.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (B?.Code !== undefined) {
      return B.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadRestXmlErrorCode");
}