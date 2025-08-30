(FK8, qwA) => {
  var {
    defineProperty: yC1,
    getOwnPropertyDescriptor: f$9,
    getOwnPropertyNames: h$9
  } = Object;
  var g$9 = Object.prototype.hasOwnProperty;
  var I5 = (A, B) => yC1(A, "name", {
    value: B,
    configurable: true
  });
  var u$9 = (A, B) => {
    for (var Q in B) {
      yC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var m$9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of h$9(B)) {
        if (!g$9.call(A, G) && G !== Q) {
          yC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = f$9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var d$9 = A => m$9(yC1({}, "__esModule", {
    value: true
  }), A);
  var VwA = {};
  u$9(VwA, {
    AwsEc2QueryProtocol: () => Uw9,
    AwsJson1_0Protocol: () => Qw9,
    AwsJson1_1Protocol: () => Zw9,
    AwsJsonRpcProtocol: () => Ee1,
    AwsQueryProtocol: () => CwA,
    AwsRestJsonProtocol: () => Yw9,
    AwsRestXmlProtocol: () => Lw9,
    JsonCodec: () => Ue1,
    JsonShapeDeserializer: () => zwA,
    JsonShapeSerializer: () => DwA,
    XmlCodec: () => wwA,
    XmlShapeDeserializer: () => $e1,
    XmlShapeSerializer: () => $wA,
    _toBool: () => l$9,
    _toNum: () => p$9,
    _toStr: () => c$9,
    awsExpectUnion: () => Ww9,
    loadRestJsonErrorCode: () => Ce1,
    loadRestXmlErrorCode: () => EwA,
    parseJsonBody: () => De1,
    parseJsonErrorBody: () => o$9,
    parseXmlBody: () => UwA,
    parseXmlErrorBody: () => qw9
  });
  qwA.exports = d$9(VwA);
  var c$9 = I5(A => {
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
  var l$9 = I5(A => {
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
  var p$9 = I5(A => {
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
  var i$9 = j6();
  var Kn = b9();
  var n$9 = yJ();
  var _h = class {
    static {
      I5(this, "SerdeContextConfig");
    }
    serdeContext;
    setSerdeContext(A) {
      this.serdeContext = A;
    }
  };
  var y91 = b9();
  var Hn = F6();
  var a$9 = ny();
  var s$9 = F6();
  function KwA(A, B, Q) {
    if (Q?.source) {
      let Z = Q.source;
      if (typeof B === "number") {
        if (B > Number.MAX_SAFE_INTEGER || B < Number.MIN_SAFE_INTEGER || Z !== String(B)) {
          if (Z.includes(".")) {
            return new s$9.NumericValue(Z, "bigDecimal");
          } else {
            return BigInt(Z);
          }
        }
      }
    }
    return B;
  }
  I5(KwA, "jsonReviver");
  var r$9 = V6();
  var HwA = I5((A, B) => r$9.collectBody(A, B).then(Q => B.utf8Encoder(Q)), "collectBodyString");
  var De1 = I5((A, B) => HwA(A, B).then(Q => {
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
  var o$9 = I5(async (A, B) => {
    let Q = await De1(A, B);
    Q.message = Q.message ?? Q.Message;
    return Q;
  }, "parseJsonErrorBody");
  var Ce1 = I5((A, B) => {
    let Q = I5((Y, I) => Object.keys(Y).find(W => W.toLowerCase() === I.toLowerCase()), "findKey");
    let Z = I5(Y => {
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
    if (B && typeof B === "object") {
      let Y = Q(B, "code");
      if (Y && B[Y] !== undefined) {
        return Z(B[Y]);
      }
      if (B.__type !== undefined) {
        return Z(B.__type);
      }
    }
  }, "loadRestJsonErrorCode");
  var zwA = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      I5(this, "JsonShapeDeserializer");
    }
    async read(A, B) {
      return this._read(A, typeof B === "string" ? JSON.parse(B, KwA) : await De1(B, this.serdeContext));
    }
    readObject(A, B) {
      return this._read(A, B);
    }
    _read(A, B) {
      let Q = B !== null && typeof B === "object";
      let Z = y91.NormalizedSchema.of(A);
      if (Z.isListSchema() && Array.isArray(B)) {
        let Y = Z.getValueSchema();
        let I = [];
        let W = !!Z.getMergedTraits().sparse;
        for (let J of B) {
          if (W || J != null) {
            I.push(this._read(Y, J));
          }
        }
        return I;
      } else if (Z.isMapSchema() && Q) {
        let Y = Z.getValueSchema();
        let I = {};
        let W = !!Z.getMergedTraits().sparse;
        for (let [J, X] of Object.entries(B)) {
          if (W || X != null) {
            I[J] = this._read(Y, X);
          }
        }
        return I;
      } else if (Z.isStructSchema() && Q) {
        let Y = {};
        for (let [I, W] of Z.structIterator()) {
          let J = this.settings.jsonName ? W.getMergedTraits().jsonName ?? I : I;
          let X = this._read(W, B[J]);
          if (X != null) {
            Y[I] = X;
          }
        }
        return Y;
      }
      if (Z.isBlobSchema() && typeof B === "string") {
        return a$9.fromBase64(B);
      }
      let G = Z.getMergedTraits().mediaType;
      if (Z.isStringSchema() && typeof B === "string" && G) {
        if (G === "application/json" || G.endsWith("+json")) {
          return Hn.LazyJsonString.from(B);
        }
      }
      if (Z.isTimestampSchema()) {
        let Y = this.settings.timestampFormat;
        switch (Y.useTrait ? Z.getSchema() === y91.SCHEMA.TIMESTAMP_DEFAULT ? Y.default : Z.getSchema() ?? Y.default : Y.default) {
          case y91.SCHEMA.TIMESTAMP_DATE_TIME:
            return Hn.parseRfc3339DateTimeWithOffset(B);
          case y91.SCHEMA.TIMESTAMP_HTTP_DATE:
            return Hn.parseRfc7231DateTime(B);
          case y91.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
            return Hn.parseEpochTimestamp(B);
          default:
            console.warn("Missing timestamp format, parsing value with Date constructor:", B);
            return new Date(B);
        }
      }
      if (Z.isBigIntegerSchema() && (typeof B === "number" || typeof B === "string")) {
        return BigInt(B);
      }
      if (Z.isBigDecimalSchema() && B != null) {
        if (B instanceof Hn.NumericValue) {
          return B;
        }
        return new Hn.NumericValue(String(B), "bigDecimal");
      }
      if (Z.isNumericSchema() && typeof B === "string") {
        switch (B) {
          case "Infinity":
            return Infinity;
          case "-Infinity":
            return -Infinity;
          case "NaN":
            return NaN;
        }
      }
      return B;
    }
  };
  var zn = b9();
  var t$9 = F6();
  var e$9 = F6();
  var Aw9 = F6();
  var WwA = String.fromCharCode(925);
  var Bw9 = class {
    static {
      I5(this, "JsonReplacer");
    }
    values = new Map();
    counter = 0;
    stage = 0;
    createReplacer() {
      if (this.stage === 1) {
        throw new Error("@aws-sdk/core/protocols - JsonReplacer already created.");
      }
      if (this.stage === 2) {
        throw new Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
      }
      this.stage = 1;
      return (A, B) => {
        if (B instanceof Aw9.NumericValue) {
          let Q = `${WwA + NaN + this.counter++}_${B.string}`;
          this.values.set(`"${Q}"`, B.string);
          return Q;
        }
        if (typeof B === "bigint") {
          let Q = B.toString();
          let Z = `${WwA + "b" + this.counter++}_${Q}`;
          this.values.set(`"${Z}"`, Q);
          return Z;
        }
        return B;
      };
    }
    replaceInJson(A) {
      if (this.stage === 0) {
        throw new Error("@aws-sdk/core/protocols - JsonReplacer not created yet.");
      }
      if (this.stage === 2) {
        throw new Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
      }
      this.stage = 2;
      if (this.counter === 0) {
        return A;
      }
      for (let [B, Q] of this.values) {
        A = A.replace(B, Q);
      }
      return A;
    }
  };
  var DwA = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      I5(this, "JsonShapeSerializer");
    }
    buffer;
    rootSchema;
    write(A, B) {
      this.rootSchema = zn.NormalizedSchema.of(A);
      this.buffer = this._write(this.rootSchema, B);
    }
    flush() {
      if (this.rootSchema?.isStructSchema() || this.rootSchema?.isDocumentSchema()) {
        let A = new Bw9();
        return A.replaceInJson(JSON.stringify(this.buffer, A.createReplacer(), 0));
      }
      return this.buffer;
    }
    _write(A, B, Q) {
      let Z = B !== null && typeof B === "object";
      let G = zn.NormalizedSchema.of(A);
      if (G.isListSchema() && Array.isArray(B)) {
        let I = G.getValueSchema();
        let W = [];
        let J = !!G.getMergedTraits().sparse;
        for (let X of B) {
          if (J || X != null) {
            W.push(this._write(I, X));
          }
        }
        return W;
      } else if (G.isMapSchema() && Z) {
        let I = G.getValueSchema();
        let W = {};
        let J = !!G.getMergedTraits().sparse;
        for (let [X, F] of Object.entries(B)) {
          if (J || F != null) {
            W[X] = this._write(I, F);
          }
        }
        return W;
      } else if (G.isStructSchema() && Z) {
        let I = {};
        for (let [W, J] of G.structIterator()) {
          let X = this.settings.jsonName ? J.getMergedTraits().jsonName ?? W : W;
          let F = this._write(J, B[W], G);
          if (F !== undefined) {
            I[X] = F;
          }
        }
        return I;
      }
      if (B === null && Q?.isStructSchema()) {
        return;
      }
      if (G.isBlobSchema() && (B instanceof Uint8Array || typeof B === "string")) {
        if (G === this.rootSchema) {
          return B;
        }
        if (!this.serdeContext?.base64Encoder) {
          throw new Error("Missing base64Encoder in serdeContext");
        }
        return this.serdeContext?.base64Encoder(B);
      }
      if (G.isTimestampSchema() && B instanceof Date) {
        let I = this.settings.timestampFormat;
        switch (I.useTrait ? G.getSchema() === zn.SCHEMA.TIMESTAMP_DEFAULT ? I.default : G.getSchema() ?? I.default : I.default) {
          case zn.SCHEMA.TIMESTAMP_DATE_TIME:
            return B.toISOString().replace(".000Z", "Z");
          case zn.SCHEMA.TIMESTAMP_HTTP_DATE:
            return t$9.dateToUtcString(B);
          case zn.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
            return B.getTime() / 1000;
          default:
            console.warn("Missing timestamp format, using epoch seconds", B);
            return B.getTime() / 1000;
        }
      }
      if (G.isNumericSchema() && typeof B === "number") {
        if (Math.abs(B) === Infinity || isNaN(B)) {
          return String(B);
        }
      }
      let Y = G.getMergedTraits().mediaType;
      if (G.isStringSchema() && typeof B === "string" && Y) {
        if (Y === "application/json" || Y.endsWith("+json")) {
          return e$9.LazyJsonString.from(B);
        }
      }
      return B;
    }
  };
  var Ue1 = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      I5(this, "JsonCodec");
    }
    createSerializer() {
      let A = new DwA(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
    createDeserializer() {
      let A = new zwA(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
  };
  var Ee1 = class extends i$9.RpcProtocol {
    static {
      I5(this, "AwsJsonRpcProtocol");
    }
    serializer;
    deserializer;
    codec;
    constructor({
      defaultNamespace: A
    }) {
      super({
        defaultNamespace: A
      });
      this.codec = new Ue1({
        timestampFormat: {
          useTrait: true,
          default: Kn.SCHEMA.TIMESTAMP_EPOCH_SECONDS
        },
        jsonName: false
      });
      this.serializer = this.codec.createSerializer();
      this.deserializer = this.codec.createDeserializer();
    }
    async serializeRequest(A, B, Q) {
      let Z = await super.serializeRequest(A, B, Q);
      if (!Z.path.endsWith("/")) {
        Z.path += "/";
      }
      Object.assign(Z.headers, {
        "content-type": `application/x-amz-json-${this.getJsonRpcVersion()}`,
        "x-amz-target": (this.getJsonRpcVersion() === "1.0" ? "JsonRpc10." : "JsonProtocol.") + Kn.NormalizedSchema.of(A).getName()
      });
      if (Kn.deref(A.input) === "unit" || !Z.body) {
        Z.body = "{}";
      }
      try {
        Z.headers["content-length"] = String(n$9.calculateBodyLength(Z.body));
      } catch (G) {}
      return Z;
    }
    getPayloadCodec() {
      return this.codec;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = Ce1(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = Kn.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = Kn.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = Kn.NormalizedSchema.of(X);
      let V = Z.message ?? Z.Message ?? "Unknown";
      let K = new X.ctor(V);
      await this.deserializeHttpMessage(X, B, Q, Z);
      let H = {};
      for (let [z, D] of F.structIterator()) {
        let C = D.getMergedTraits().jsonName ?? z;
        H[z] = this.codec.createDeserializer().readObject(D, Z[C]);
      }
      Object.assign(K, {
        $metadata: G,
        $response: Q,
        $fault: F.getMergedTraits().error,
        message: V,
        ...H
      });
      throw K;
    }
  };
  var Qw9 = class extends Ee1 {
    static {
      I5(this, "AwsJson1_0Protocol");
    }
    constructor({
      defaultNamespace: A
    }) {
      super({
        defaultNamespace: A
      });
    }
    getShapeId() {
      return "aws.protocols#awsJson1_0";
    }
    getJsonRpcVersion() {
      return "1.0";
    }
  };
  var Zw9 = class extends Ee1 {
    static {
      I5(this, "AwsJson1_1Protocol");
    }
    constructor({
      defaultNamespace: A
    }) {
      super({
        defaultNamespace: A
      });
    }
    getShapeId() {
      return "aws.protocols#awsJson1_1";
    }
    getJsonRpcVersion() {
      return "1.1";
    }
  };
  var Ve1 = j6();
  var k91 = b9();
  var Gw9 = yJ();
  var Yw9 = class extends Ve1.HttpBindingProtocol {
    static {
      I5(this, "AwsRestJsonProtocol");
    }
    serializer;
    deserializer;
    codec;
    constructor({
      defaultNamespace: A
    }) {
      super({
        defaultNamespace: A
      });
      let B = {
        timestampFormat: {
          useTrait: true,
          default: k91.SCHEMA.TIMESTAMP_EPOCH_SECONDS
        },
        httpBindings: true,
        jsonName: true
      };
      this.codec = new Ue1(B);
      this.serializer = new Ve1.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B);
      this.deserializer = new Ve1.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B);
    }
    getShapeId() {
      return "aws.protocols#restJson1";
    }
    getPayloadCodec() {
      return this.codec;
    }
    setSerdeContext(A) {
      this.codec.setSerdeContext(A);
      super.setSerdeContext(A);
    }
    async serializeRequest(A, B, Q) {
      let Z = await super.serializeRequest(A, B, Q);
      let G = k91.NormalizedSchema.of(A.input);
      let Y = G.getMemberSchemas();
      if (!Z.headers["content-type"]) {
        let I = Object.values(Y).find(W => {
          return !!W.getMergedTraits().httpPayload;
        });
        if (I) {
          let W = I.getMergedTraits().mediaType;
          if (W) {
            Z.headers["content-type"] = W;
          } else if (I.isStringSchema()) {
            Z.headers["content-type"] = "text/plain";
          } else if (I.isBlobSchema()) {
            Z.headers["content-type"] = "application/octet-stream";
          } else {
            Z.headers["content-type"] = "application/json";
          }
        } else if (!G.isUnitSchema()) {
          if (Object.values(Y).find(J => {
            let {
              httpQuery: X,
              httpQueryParams: F,
              httpHeader: V,
              httpLabel: K,
              httpPrefixHeaders: H
            } = J.getMergedTraits();
            return !X && !F && !V && !K && H === undefined;
          })) {
            Z.headers["content-type"] = "application/json";
          }
        }
      }
      if (Z.headers["content-type"] && !Z.body) {
        Z.body = "{}";
      }
      if (Z.body) {
        try {
          Z.headers["content-length"] = String(Gw9.calculateBodyLength(Z.body));
        } catch (I) {}
      }
      return Z;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = Ce1(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = k91.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = k91.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = k91.NormalizedSchema.of(X);
      let V = Z.message ?? Z.Message ?? "Unknown";
      let K = new X.ctor(V);
      await this.deserializeHttpMessage(X, B, Q, Z);
      let H = {};
      for (let [z, D] of F.structIterator()) {
        let C = D.getMergedTraits().jsonName ?? z;
        H[z] = this.codec.createDeserializer().readObject(D, Z[C]);
      }
      Object.assign(K, {
        $metadata: G,
        $response: Q,
        $fault: F.getMergedTraits().error,
        message: V,
        ...H
      });
      throw K;
    }
  };
  var Iw9 = V6();
  var Ww9 = I5(A => {
    if (A == null) {
      return;
    }
    if (typeof A === "object" && "__type" in A) {
      delete A.__type;
    }
    return Iw9.expectUnion(A);
  }, "awsExpectUnion");
  var Ke1 = j6();
  var ry = b9();
  var Jw9 = yJ();
  var Xw9 = j6();
  var JwA = b9();
  var Fw9 = V6();
  var Vw9 = mB();
  var Kw9 = jN();
  var $e1 = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
      this.stringDeserializer = new Xw9.FromStringShapeDeserializer(A);
    }
    static {
      I5(this, "XmlShapeDeserializer");
    }
    stringDeserializer;
    setSerdeContext(A) {
      this.serdeContext = A;
      this.stringDeserializer.setSerdeContext(A);
    }
    read(A, B, Q) {
      let Z = JwA.NormalizedSchema.of(A);
      let G = Z.getMemberSchemas();
      if (Z.isStructSchema() && Z.isMemberSchema() && !!Object.values(G).find(J => {
        return !!J.getMemberTraits().eventPayload;
      })) {
        let J = {};
        let X = Object.keys(G)[0];
        if (G[X].isBlobSchema()) {
          J[X] = B;
        } else {
          J[X] = this.read(G[X], B);
        }
        return J;
      }
      let I = (this.serdeContext?.utf8Encoder ?? Vw9.toUtf8)(B);
      let W = this.parseXml(I);
      return this.readSchema(A, Q ? W[Q] : W);
    }
    readSchema(A, B) {
      let Q = JwA.NormalizedSchema.of(A);
      let Z = Q.getMergedTraits();
      let G = Q.getSchema();
      if (Q.isListSchema() && !Array.isArray(B)) {
        return this.readSchema(G, [B]);
      }
      if (B == null) {
        return B;
      }
      if (typeof B === "object") {
        let Y = !!Z.sparse;
        let I = !!Z.xmlFlattened;
        if (Q.isListSchema()) {
          let J = Q.getValueSchema();
          let X = [];
          let F = J.getMergedTraits().xmlName ?? "member";
          let V = I ? B : (B[0] ?? B)[F];
          let K = Array.isArray(V) ? V : [V];
          for (let H of K) {
            if (H != null || Y) {
              X.push(this.readSchema(J, H));
            }
          }
          return X;
        }
        let W = {};
        if (Q.isMapSchema()) {
          let J = Q.getKeySchema();
          let X = Q.getValueSchema();
          let F;
          if (I) {
            F = Array.isArray(B) ? B : [B];
          } else {
            F = Array.isArray(B.entry) ? B.entry : [B.entry];
          }
          let V = J.getMergedTraits().xmlName ?? "key";
          let K = X.getMergedTraits().xmlName ?? "value";
          for (let H of F) {
            let z = H[V];
            let D = H[K];
            if (D != null || Y) {
              W[z] = this.readSchema(X, D);
            }
          }
          return W;
        }
        if (Q.isStructSchema()) {
          for (let [J, X] of Q.structIterator()) {
            let F = X.getMergedTraits();
            let V = !F.httpPayload ? X.getMemberTraits().xmlName ?? J : F.xmlName ?? X.getName();
            if (B[V] != null) {
              W[J] = this.readSchema(X, B[V]);
            }
          }
          return W;
        }
        if (Q.isDocumentSchema()) {
          return B;
        }
        throw new Error(`@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${Q.getName(true)}`);
      } else {
        if (Q.isListSchema()) {
          return [];
        } else if (Q.isMapSchema() || Q.isStructSchema()) {
          return {};
        }
        return this.stringDeserializer.read(Q, B);
      }
    }
    parseXml(A) {
      if (A.length) {
        let B = new Kw9.XMLParser({
          attributeNamePrefix: "",
          htmlEntities: true,
          ignoreAttributes: false,
          ignoreDeclaration: true,
          parseTagValue: false,
          trimValues: false,
          tagValueProcessor: I5((I, W) => W.trim() === "" && W.includes(`
`) ? "" : undefined, "tagValueProcessor")
        });
        B.addEntity("#xD", "\r");
        B.addEntity("#10", `
`);
        let Q;
        try {
          Q = B.parse(A, true);
        } catch (I) {
          if (I && typeof I === "object") {
            Object.defineProperty(I, "$responseBodyText", {
              value: A
            });
          }
          throw I;
        }
        let Z = "#text";
        let G = Object.keys(Q)[0];
        let Y = Q[G];
        if (Y[Z]) {
          Y[G] = Y[Z];
          delete Y[Z];
        }
        return Fw9.getValueFromTextNode(Y);
      }
      return {};
    }
  };
  var He1 = j6();
  var jC1 = b9();
  var Hw9 = F6();
  var zw9 = V6();
  var Dw9 = ny();
  var Cw9 = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      I5(this, "QueryShapeSerializer");
    }
    buffer;
    write(A, B, Q = "") {
      if (this.buffer === undefined) {
        this.buffer = "";
      }
      let Z = jC1.NormalizedSchema.of(A);
      if (Q && !Q.endsWith(".")) {
        Q += ".";
      }
      if (Z.isBlobSchema()) {
        if (typeof B === "string" || B instanceof Uint8Array) {
          this.writeKey(Q);
          this.writeValue((this.serdeContext?.base64Encoder ?? Dw9.toBase64)(B));
        }
      } else if (Z.isBooleanSchema() || Z.isNumericSchema() || Z.isStringSchema()) {
        if (B != null) {
          this.writeKey(Q);
          this.writeValue(String(B));
        }
      } else if (Z.isBigIntegerSchema()) {
        if (B != null) {
          this.writeKey(Q);
          this.writeValue(String(B));
        }
      } else if (Z.isBigDecimalSchema()) {
        if (B != null) {
          this.writeKey(Q);
          this.writeValue(B instanceof Hw9.NumericValue ? B.string : String(B));
        }
      } else if (Z.isTimestampSchema()) {
        if (B instanceof Date) {
          this.writeKey(Q);
          switch (He1.determineTimestampFormat(Z, this.settings)) {
            case jC1.SCHEMA.TIMESTAMP_DATE_TIME:
              this.writeValue(B.toISOString().replace(".000Z", "Z"));
              break;
            case jC1.SCHEMA.TIMESTAMP_HTTP_DATE:
              this.writeValue(zw9.dateToUtcString(B));
              break;
            case jC1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
              this.writeValue(String(B.getTime() / 1000));
              break;
          }
        }
      } else if (Z.isDocumentSchema()) {
        throw new Error(`@aws-sdk/core/protocols - QuerySerializer unsupported document type ${Z.getName(true)}`);
      } else if (Z.isListSchema()) {
        if (Array.isArray(B)) {
          if (B.length === 0) {
            if (this.settings.serializeEmptyLists) {
              this.writeKey(Q);
              this.writeValue("");
            }
          } else {
            let G = Z.getValueSchema();
            let Y = this.settings.flattenLists || Z.getMergedTraits().xmlFlattened;
            let I = 1;
            for (let W of B) {
              if (W == null) {
                continue;
              }
              let J = this.getKey("member", G.getMergedTraits().xmlName);
              let X = Y ? `${Q}${I}` : `${Q}${J}.${I}`;
              this.write(G, W, X);
              ++I;
            }
          }
        }
      } else if (Z.isMapSchema()) {
        if (B && typeof B === "object") {
          let G = Z.getKeySchema();
          let Y = Z.getValueSchema();
          let I = Z.getMergedTraits().xmlFlattened;
          let W = 1;
          for (let [J, X] of Object.entries(B)) {
            if (X == null) {
              continue;
            }
            let F = this.getKey("key", G.getMergedTraits().xmlName);
            let V = I ? `${Q}${W}.${F}` : `${Q}entry.${W}.${F}`;
            let K = this.getKey("value", Y.getMergedTraits().xmlName);
            let H = I ? `${Q}${W}.${K}` : `${Q}entry.${W}.${K}`;
            this.write(G, J, V);
            this.write(Y, X, H);
            ++W;
          }
        }
      } else if (Z.isStructSchema()) {
        if (B && typeof B === "object") {
          for (let [G, Y] of Z.structIterator()) {
            if (B[G] == null) {
              continue;
            }
            let I = this.getKey(G, Y.getMergedTraits().xmlName);
            let W = `${Q}${I}`;
            this.write(Y, B[G], W);
          }
        }
      } else if (Z.isUnitSchema()) ;else {
        throw new Error(`@aws-sdk/core/protocols - QuerySerializer unrecognized schema type ${Z.getName(true)}`);
      }
    }
    flush() {
      if (this.buffer === undefined) {
        throw new Error("@aws-sdk/core/protocols - QuerySerializer cannot flush with nothing written to buffer.");
      }
      let A = this.buffer;
      delete this.buffer;
      return A;
    }
    getKey(A, B) {
      let Q = B ?? A;
      if (this.settings.capitalizeKeys) {
        return Q[0].toUpperCase() + Q.slice(1);
      }
      return Q;
    }
    writeKey(A) {
      if (A.endsWith(".")) {
        A = A.slice(0, A.length - 1);
      }
      this.buffer += `&${He1.extendedEncodeURIComponent(A)}=`;
    }
    writeValue(A) {
      this.buffer += He1.extendedEncodeURIComponent(A);
    }
  };
  var CwA = class extends Ke1.RpcProtocol {
    constructor(A) {
      super({
        defaultNamespace: A.defaultNamespace
      });
      this.options = A;
      let B = {
        timestampFormat: {
          useTrait: true,
          default: ry.SCHEMA.TIMESTAMP_DATE_TIME
        },
        httpBindings: false,
        xmlNamespace: A.xmlNamespace,
        serviceNamespace: A.defaultNamespace,
        serializeEmptyLists: true
      };
      this.serializer = new Cw9(B);
      this.deserializer = new $e1(B);
    }
    static {
      I5(this, "AwsQueryProtocol");
    }
    serializer;
    deserializer;
    getShapeId() {
      return "aws.protocols#awsQuery";
    }
    setSerdeContext(A) {
      this.serializer.setSerdeContext(A);
      this.deserializer.setSerdeContext(A);
    }
    getPayloadCodec() {
      throw new Error("AWSQuery protocol has no payload codec.");
    }
    async serializeRequest(A, B, Q) {
      let Z = await super.serializeRequest(A, B, Q);
      if (!Z.path.endsWith("/")) {
        Z.path += "/";
      }
      Object.assign(Z.headers, {
        "content-type": "application/x-www-form-urlencoded"
      });
      if (ry.deref(A.input) === "unit" || !Z.body) {
        Z.body = "";
      }
      Z.body = `Action=${A.name.split("#")[1]}&Version=${this.options.version}${Z.body}`;
      if (Z.body.endsWith("&")) {
        Z.body = Z.body.slice(-1);
      }
      try {
        Z.headers["content-length"] = String(Jw9.calculateBodyLength(Z.body));
      } catch (G) {}
      return Z;
    }
    async deserializeResponse(A, B, Q) {
      let Z = this.deserializer;
      let G = ry.NormalizedSchema.of(A.output);
      let Y = {};
      if (Q.statusCode >= 300) {
        let X = await Ke1.collectBody(Q.body, B);
        if (X.byteLength > 0) {
          Object.assign(Y, await Z.read(ry.SCHEMA.DOCUMENT, X));
        }
        await this.handleError(A, B, Q, Y, this.deserializeMetadata(Q));
      }
      for (let X in Q.headers) {
        let F = Q.headers[X];
        delete Q.headers[X];
        Q.headers[X.toLowerCase()] = F;
      }
      let I = G.isStructSchema() && this.useNestedResult() ? A.name.split("#")[1] + "Result" : undefined;
      let W = await Ke1.collectBody(Q.body, B);
      if (W.byteLength > 0) {
        Object.assign(Y, await Z.read(G, W, I));
      }
      return {
        $metadata: this.deserializeMetadata(Q),
        ...Y
      };
    }
    useNestedResult() {
      return true;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = this.loadQueryErrorCode(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = this.loadQueryError(Z);
      let X = ry.TypeRegistry.for(I);
      let F;
      try {
        F = X.find(D => ry.NormalizedSchema.of(D).getMergedTraits().awsQueryError?.[0] === W);
        if (!F) {
          F = X.getSchema(Y);
        }
      } catch (D) {
        let C = ry.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (C) {
          let w = C.ctor;
          throw Object.assign(new w(W), J);
        }
        throw new Error(W);
      }
      let V = ry.NormalizedSchema.of(F);
      let K = this.loadQueryErrorMessage(Z);
      let H = new F.ctor(K);
      let z = {};
      for (let [D, C] of V.structIterator()) {
        let w = C.getMergedTraits().xmlName ?? D;
        let L = J[w] ?? Z[w];
        z[D] = this.deserializer.readSchema(C, L);
      }
      Object.assign(H, {
        $metadata: G,
        $response: Q,
        $fault: V.getMergedTraits().error,
        message: K,
        ...z
      });
      throw H;
    }
    loadQueryErrorCode(A, B) {
      let Q = (B.Errors?.[0]?.Error ?? B.Errors?.Error ?? B.Error)?.Code;
      if (Q !== undefined) {
        return Q;
      }
      if (A.statusCode == 404) {
        return "NotFound";
      }
    }
    loadQueryError(A) {
      return A.Errors?.[0]?.Error ?? A.Errors?.Error ?? A.Error;
    }
    loadQueryErrorMessage(A) {
      let B = this.loadQueryError(A);
      return B?.message ?? B?.Message ?? A.message ?? A.Message ?? "Unknown";
    }
  };
  var Uw9 = class extends CwA {
    constructor(A) {
      super(A);
      this.options = A;
      let B = {
        capitalizeKeys: true,
        flattenLists: true,
        serializeEmptyLists: false
      };
      Object.assign(this.serializer.settings, B);
    }
    static {
      I5(this, "AwsEc2QueryProtocol");
    }
    useNestedResult() {
      return false;
    }
  };
  var ze1 = j6();
  var _91 = b9();
  var Ew9 = yJ();
  var $w9 = V6();
  var ww9 = jN();
  var UwA = I5((A, B) => HwA(A, B).then(Q => {
    if (Q.length) {
      let Z = new ww9.XMLParser({
        attributeNamePrefix: "",
        htmlEntities: true,
        ignoreAttributes: false,
        ignoreDeclaration: true,
        parseTagValue: false,
        trimValues: false,
        tagValueProcessor: I5((J, X) => X.trim() === "" && X.includes(`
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
      return $w9.getValueFromTextNode(W);
    }
    return {};
  }), "parseXmlBody");
  var qw9 = I5(async (A, B) => {
    let Q = await UwA(A, B);
    if (Q.Error) {
      Q.Error.message = Q.Error.message ?? Q.Error.Message;
    }
    return Q;
  }, "parseXmlErrorBody");
  var EwA = I5((A, B) => {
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
  var yN = j91();
  var kh = b9();
  var Nw9 = F6();
  var XwA = V6();
  var FwA = ny();
  var $wA = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      I5(this, "XmlShapeSerializer");
    }
    stringBuffer;
    byteBuffer;
    buffer;
    write(A, B) {
      let Q = kh.NormalizedSchema.of(A);
      if (Q.isStringSchema() && typeof B === "string") {
        this.stringBuffer = B;
      } else if (Q.isBlobSchema()) {
        this.byteBuffer = "byteLength" in B ? B : (this.serdeContext?.base64Decoder ?? FwA.fromBase64)(B);
      } else {
        this.buffer = this.writeStruct(Q, B, undefined);
        let Z = Q.getMergedTraits();
        if (Z.httpPayload && !Z.xmlName) {
          this.buffer.withName(Q.getName());
        }
      }
    }
    flush() {
      if (this.byteBuffer !== undefined) {
        let B = this.byteBuffer;
        delete this.byteBuffer;
        return B;
      }
      if (this.stringBuffer !== undefined) {
        let B = this.stringBuffer;
        delete this.stringBuffer;
        return B;
      }
      let A = this.buffer;
      if (this.settings.xmlNamespace) {
        if (!A?.attributes?.xmlns) {
          A.addAttribute("xmlns", this.settings.xmlNamespace);
        }
      }
      delete this.buffer;
      return A.toString();
    }
    writeStruct(A, B, Q) {
      let Z = A.getMergedTraits();
      let G = A.isMemberSchema() && !Z.httpPayload ? A.getMemberTraits().xmlName ?? A.getMemberName() : Z.xmlName ?? A.getName();
      if (!G || !A.isStructSchema()) {
        throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${A.getName(true)}.`);
      }
      let Y = yN.XmlNode.of(G);
      let [I, W] = this.getXmlnsAttribute(A, Q);
      if (W) {
        Y.addAttribute(I, W);
      }
      for (let [J, X] of A.structIterator()) {
        let F = B[J];
        if (F != null) {
          if (X.getMergedTraits().xmlAttribute) {
            Y.addAttribute(X.getMergedTraits().xmlName ?? J, this.writeSimple(X, F));
            continue;
          }
          if (X.isListSchema()) {
            this.writeList(X, F, Y, W);
          } else if (X.isMapSchema()) {
            this.writeMap(X, F, Y, W);
          } else if (X.isStructSchema()) {
            Y.addChildNode(this.writeStruct(X, F, W));
          } else {
            let V = yN.XmlNode.of(X.getMergedTraits().xmlName ?? X.getMemberName());
            this.writeSimpleInto(X, F, V, W);
            Y.addChildNode(V);
          }
        }
      }
      return Y;
    }
    writeList(A, B, Q, Z) {
      if (!A.isMemberSchema()) {
        throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${A.getName(true)}`);
      }
      let G = A.getMergedTraits();
      let Y = A.getValueSchema();
      let I = Y.getMergedTraits();
      let W = !!I.sparse;
      let J = !!G.xmlFlattened;
      let [X, F] = this.getXmlnsAttribute(A, Z);
      let V = I5((K, H) => {
        if (Y.isListSchema()) {
          this.writeList(Y, Array.isArray(H) ? H : [H], K, F);
        } else if (Y.isMapSchema()) {
          this.writeMap(Y, H, K, F);
        } else if (Y.isStructSchema()) {
          let z = this.writeStruct(Y, H, F);
          K.addChildNode(z.withName(J ? G.xmlName ?? A.getMemberName() : I.xmlName ?? "member"));
        } else {
          let z = yN.XmlNode.of(J ? G.xmlName ?? A.getMemberName() : I.xmlName ?? "member");
          this.writeSimpleInto(Y, H, z, F);
          K.addChildNode(z);
        }
      }, "writeItem");
      if (J) {
        for (let K of B) {
          if (W || K != null) {
            V(Q, K);
          }
        }
      } else {
        let K = yN.XmlNode.of(G.xmlName ?? A.getMemberName());
        if (F) {
          K.addAttribute(X, F);
        }
        for (let H of B) {
          if (W || H != null) {
            V(K, H);
          }
        }
        Q.addChildNode(K);
      }
    }
    writeMap(A, B, Q, Z, G = false) {
      if (!A.isMemberSchema()) {
        throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${A.getName(true)}`);
      }
      let Y = A.getMergedTraits();
      let I = A.getKeySchema();
      let J = I.getMergedTraits().xmlName ?? "key";
      let X = A.getValueSchema();
      let F = X.getMergedTraits();
      let V = F.xmlName ?? "value";
      let K = !!F.sparse;
      let H = !!Y.xmlFlattened;
      let [z, D] = this.getXmlnsAttribute(A, Z);
      let C = I5((w, L, N) => {
        let T = yN.XmlNode.of(J, L);
        let [M, P] = this.getXmlnsAttribute(I, D);
        if (P) {
          T.addAttribute(M, P);
        }
        w.addChildNode(T);
        let _ = yN.XmlNode.of(V);
        if (X.isListSchema()) {
          this.writeList(X, N, _, D);
        } else if (X.isMapSchema()) {
          this.writeMap(X, N, _, D, true);
        } else if (X.isStructSchema()) {
          _ = this.writeStruct(X, N, D);
        } else {
          this.writeSimpleInto(X, N, _, D);
        }
        w.addChildNode(_);
      }, "addKeyValue");
      if (H) {
        for (let [w, L] of Object.entries(B)) {
          if (K || L != null) {
            let N = yN.XmlNode.of(Y.xmlName ?? A.getMemberName());
            C(N, w, L);
            Q.addChildNode(N);
          }
        }
      } else {
        let w;
        if (!G) {
          w = yN.XmlNode.of(Y.xmlName ?? A.getMemberName());
          if (D) {
            w.addAttribute(z, D);
          }
          Q.addChildNode(w);
        }
        for (let [L, N] of Object.entries(B)) {
          if (K || N != null) {
            let T = yN.XmlNode.of("entry");
            C(T, L, N);
            (G ? Q : w).addChildNode(T);
          }
        }
      }
    }
    writeSimple(A, B) {
      if (B === null) {
        throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
      }
      let Q = kh.NormalizedSchema.of(A);
      let Z = null;
      if (B && typeof B === "object") {
        if (Q.isBlobSchema()) {
          Z = (this.serdeContext?.base64Encoder ?? FwA.toBase64)(B);
        } else if (Q.isTimestampSchema() && B instanceof Date) {
          let G = this.settings.timestampFormat;
          switch (G.useTrait ? Q.getSchema() === kh.SCHEMA.TIMESTAMP_DEFAULT ? G.default : Q.getSchema() ?? G.default : G.default) {
            case kh.SCHEMA.TIMESTAMP_DATE_TIME:
              Z = B.toISOString().replace(".000Z", "Z");
              break;
            case kh.SCHEMA.TIMESTAMP_HTTP_DATE:
              Z = XwA.dateToUtcString(B);
              break;
            case kh.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
              Z = String(B.getTime() / 1000);
              break;
            default:
              console.warn("Missing timestamp format, using http date", B);
              Z = XwA.dateToUtcString(B);
              break;
          }
        } else if (Q.isBigDecimalSchema() && B) {
          if (B instanceof Nw9.NumericValue) {
            return B.string;
          }
          return String(B);
        } else if (Q.isMapSchema() || Q.isListSchema()) {
          throw new Error("@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.");
        } else {
          throw new Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${Q.getName(true)}`);
        }
      }
      if (Q.isStringSchema() || Q.isBooleanSchema() || Q.isNumericSchema() || Q.isBigIntegerSchema() || Q.isBigDecimalSchema()) {
        Z = String(B);
      }
      if (Z === null) {
        throw new Error(`Unhandled schema-value pair ${Q.getName(true)}=${B}`);
      }
      return Z;
    }
    writeSimpleInto(A, B, Q, Z) {
      let G = this.writeSimple(A, B);
      let Y = kh.NormalizedSchema.of(A);
      let I = new yN.XmlText(G);
      let [W, J] = this.getXmlnsAttribute(Y, Z);
      if (J) {
        Q.addAttribute(W, J);
      }
      Q.addChildNode(I);
    }
    getXmlnsAttribute(A, B) {
      let Q = A.getMergedTraits();
      let [Z, G] = Q.xmlNamespace ?? [];
      if (G && G !== B) {
        return [Z ? `xmlns:${Z}` : "xmlns", G];
      }
      return [undefined, undefined];
    }
  };
  var wwA = class extends _h {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      I5(this, "XmlCodec");
    }
    createSerializer() {
      let A = new $wA(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
    createDeserializer() {
      let A = new $e1(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
  };
  var Lw9 = class extends ze1.HttpBindingProtocol {
    static {
      I5(this, "AwsRestXmlProtocol");
    }
    codec;
    serializer;
    deserializer;
    constructor(A) {
      super(A);
      let B = {
        timestampFormat: {
          useTrait: true,
          default: _91.SCHEMA.TIMESTAMP_DATE_TIME
        },
        httpBindings: true,
        xmlNamespace: A.xmlNamespace,
        serviceNamespace: A.defaultNamespace
      };
      this.codec = new wwA(B);
      this.serializer = new ze1.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B);
      this.deserializer = new ze1.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B);
    }
    getPayloadCodec() {
      return this.codec;
    }
    getShapeId() {
      return "aws.protocols#restXml";
    }
    async serializeRequest(A, B, Q) {
      let Z = await super.serializeRequest(A, B, Q);
      let G = _91.NormalizedSchema.of(A.input);
      let Y = G.getMemberSchemas();
      Z.path = String(Z.path).split("/").filter(I => {
        return I !== "{Bucket}";
      }).join("/") || "/";
      if (!Z.headers["content-type"]) {
        let I = Object.values(Y).find(W => {
          return !!W.getMergedTraits().httpPayload;
        });
        if (I) {
          let W = I.getMergedTraits().mediaType;
          if (W) {
            Z.headers["content-type"] = W;
          } else if (I.isStringSchema()) {
            Z.headers["content-type"] = "text/plain";
          } else if (I.isBlobSchema()) {
            Z.headers["content-type"] = "application/octet-stream";
          } else {
            Z.headers["content-type"] = "application/xml";
          }
        } else if (!G.isUnitSchema()) {
          if (Object.values(Y).find(J => {
            let {
              httpQuery: X,
              httpQueryParams: F,
              httpHeader: V,
              httpLabel: K,
              httpPrefixHeaders: H
            } = J.getMergedTraits();
            return !X && !F && !V && !K && H === undefined;
          })) {
            Z.headers["content-type"] = "application/xml";
          }
        }
      }
      if (Z.headers["content-type"] === "application/xml") {
        if (typeof Z.body === "string") {
          Z.body = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>" + Z.body;
        }
      }
      if (Z.body) {
        try {
          Z.headers["content-length"] = String(Ew9.calculateBodyLength(Z.body));
        } catch (I) {}
      }
      return Z;
    }
    async deserializeResponse(A, B, Q) {
      return super.deserializeResponse(A, B, Q);
    }
    async handleError(A, B, Q, Z, G) {
      let Y = EwA(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = _91.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = _91.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = _91.NormalizedSchema.of(X);
      let V = Z.Error?.message ?? Z.Error?.Message ?? Z.message ?? Z.Message ?? "Unknown";
      let K = new X.ctor(V);
      await this.deserializeHttpMessage(X, B, Q, Z);
      let H = {};
      for (let [z, D] of F.structIterator()) {
        let C = D.getMergedTraits().xmlName ?? z;
        let w = Z.Error?.[C] ?? Z[C];
        H[z] = this.codec.createDeserializer().readSchema(D, w);
      }
      Object.assign(K, {
        $metadata: G,
        $response: Q,
        $fault: F.getMergedTraits().error,
        message: V,
        ...H
      });
      throw K;
    }
  };
}