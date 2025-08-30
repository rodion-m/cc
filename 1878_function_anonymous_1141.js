(mN8, qQ2) => {
  var {
    defineProperty: rq1,
    getOwnPropertyDescriptor: CK4,
    getOwnPropertyNames: UK4
  } = Object;
  var EK4 = Object.prototype.hasOwnProperty;
  var J5 = (A, B) => rq1(A, "name", {
    value: B,
    configurable: true
  });
  var $K4 = (A, B) => {
    for (var Q in B) {
      rq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var wK4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of UK4(B)) {
        if (!EK4.call(A, G) && G !== Q) {
          rq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = CK4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var qK4 = A => wK4(rq1({}, "__esModule", {
    value: true
  }), A);
  var VQ2 = {};
  $K4(VQ2, {
    AwsEc2QueryProtocol: () => rK4,
    AwsJson1_0Protocol: () => vK4,
    AwsJson1_1Protocol: () => bK4,
    AwsJsonRpcProtocol: () => k60,
    AwsQueryProtocol: () => CQ2,
    AwsRestJsonProtocol: () => hK4,
    AwsRestXmlProtocol: () => QH4,
    JsonCodec: () => y60,
    JsonShapeDeserializer: () => zQ2,
    JsonShapeSerializer: () => DQ2,
    XmlCodec: () => wQ2,
    XmlShapeDeserializer: () => _60,
    XmlShapeSerializer: () => $Q2,
    _toBool: () => LK4,
    _toNum: () => MK4,
    _toStr: () => NK4,
    awsExpectUnion: () => uK4,
    loadRestJsonErrorCode: () => j60,
    loadRestXmlErrorCode: () => EQ2,
    parseJsonBody: () => S60,
    parseJsonErrorBody: () => jK4,
    parseXmlBody: () => UQ2,
    parseXmlErrorBody: () => AH4
  });
  qQ2.exports = qK4(VQ2);
  var NK4 = J5(A => {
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
  var LK4 = J5(A => {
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
  var MK4 = J5(A => {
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
  var OK4 = j6();
  var ks = b9();
  var RK4 = yJ();
  var Og = class {
    static {
      J5(this, "SerdeContextConfig");
    }
    serdeContext;
    setSerdeContext(A) {
      this.serdeContext = A;
    }
  };
  var Z51 = b9();
  var _s = F6();
  var TK4 = ck();
  var PK4 = F6();
  function KQ2(A, B, Q) {
    if (Q?.source) {
      let Z = Q.source;
      if (typeof B === "number") {
        if (B > Number.MAX_SAFE_INTEGER || B < Number.MIN_SAFE_INTEGER || Z !== String(B)) {
          if (Z.includes(".")) {
            return new PK4.NumericValue(Z, "bigDecimal");
          } else {
            return BigInt(Z);
          }
        }
      }
    }
    return B;
  }
  J5(KQ2, "jsonReviver");
  var SK4 = u4();
  var HQ2 = J5((A, B) => SK4.collectBody(A, B).then(Q => B.utf8Encoder(Q)), "collectBodyString");
  var S60 = J5((A, B) => HQ2(A, B).then(Q => {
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
  var jK4 = J5(async (A, B) => {
    let Q = await S60(A, B);
    Q.message = Q.message ?? Q.Message;
    return Q;
  }, "parseJsonErrorBody");
  var j60 = J5((A, B) => {
    let Q = J5((Y, I) => Object.keys(Y).find(W => W.toLowerCase() === I.toLowerCase()), "findKey");
    let Z = J5(Y => {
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
  var zQ2 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      J5(this, "JsonShapeDeserializer");
    }
    async read(A, B) {
      return this._read(A, typeof B === "string" ? JSON.parse(B, KQ2) : await S60(B, this.serdeContext));
    }
    readObject(A, B) {
      return this._read(A, B);
    }
    _read(A, B) {
      let Q = B !== null && typeof B === "object";
      let Z = Z51.NormalizedSchema.of(A);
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
        return TK4.fromBase64(B);
      }
      let G = Z.getMergedTraits().mediaType;
      if (Z.isStringSchema() && typeof B === "string" && G) {
        if (G === "application/json" || G.endsWith("+json")) {
          return _s.LazyJsonString.from(B);
        }
      }
      if (Z.isTimestampSchema()) {
        let Y = this.settings.timestampFormat;
        switch (Y.useTrait ? Z.getSchema() === Z51.SCHEMA.TIMESTAMP_DEFAULT ? Y.default : Z.getSchema() ?? Y.default : Y.default) {
          case Z51.SCHEMA.TIMESTAMP_DATE_TIME:
            return _s.parseRfc3339DateTimeWithOffset(B);
          case Z51.SCHEMA.TIMESTAMP_HTTP_DATE:
            return _s.parseRfc7231DateTime(B);
          case Z51.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
            return _s.parseEpochTimestamp(B);
          default:
            console.warn("Missing timestamp format, parsing value with Date constructor:", B);
            return new Date(B);
        }
      }
      if (Z.isBigIntegerSchema() && (typeof B === "number" || typeof B === "string")) {
        return BigInt(B);
      }
      if (Z.isBigDecimalSchema() && B != null) {
        if (B instanceof _s.NumericValue) {
          return B;
        }
        return new _s.NumericValue(String(B), "bigDecimal");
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
  var xs = b9();
  var yK4 = F6();
  var kK4 = F6();
  var _K4 = F6();
  var WQ2 = String.fromCharCode(925);
  var xK4 = class {
    static {
      J5(this, "JsonReplacer");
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
        if (B instanceof _K4.NumericValue) {
          let Q = `${WQ2 + NaN + this.counter++}_${B.string}`;
          this.values.set(`"${Q}"`, B.string);
          return Q;
        }
        if (typeof B === "bigint") {
          let Q = B.toString();
          let Z = `${WQ2 + "b" + this.counter++}_${Q}`;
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
  var DQ2 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      J5(this, "JsonShapeSerializer");
    }
    buffer;
    rootSchema;
    write(A, B) {
      this.rootSchema = xs.NormalizedSchema.of(A);
      this.buffer = this._write(this.rootSchema, B);
    }
    flush() {
      if (this.rootSchema?.isStructSchema() || this.rootSchema?.isDocumentSchema()) {
        let A = new xK4();
        return A.replaceInJson(JSON.stringify(this.buffer, A.createReplacer(), 0));
      }
      return this.buffer;
    }
    _write(A, B, Q) {
      let Z = B !== null && typeof B === "object";
      let G = xs.NormalizedSchema.of(A);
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
        switch (I.useTrait ? G.getSchema() === xs.SCHEMA.TIMESTAMP_DEFAULT ? I.default : G.getSchema() ?? I.default : I.default) {
          case xs.SCHEMA.TIMESTAMP_DATE_TIME:
            return B.toISOString().replace(".000Z", "Z");
          case xs.SCHEMA.TIMESTAMP_HTTP_DATE:
            return yK4.dateToUtcString(B);
          case xs.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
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
          return kK4.LazyJsonString.from(B);
        }
      }
      return B;
    }
  };
  var y60 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      J5(this, "JsonCodec");
    }
    createSerializer() {
      let A = new DQ2(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
    createDeserializer() {
      let A = new zQ2(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
  };
  var k60 = class extends OK4.RpcProtocol {
    static {
      J5(this, "AwsJsonRpcProtocol");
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
      this.codec = new y60({
        timestampFormat: {
          useTrait: true,
          default: ks.SCHEMA.TIMESTAMP_EPOCH_SECONDS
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
        "x-amz-target": (this.getJsonRpcVersion() === "1.0" ? "JsonRpc10." : "JsonProtocol.") + ks.NormalizedSchema.of(A).getName()
      });
      if (ks.deref(A.input) === "unit" || !Z.body) {
        Z.body = "{}";
      }
      try {
        Z.headers["content-length"] = String(RK4.calculateBodyLength(Z.body));
      } catch (G) {}
      return Z;
    }
    getPayloadCodec() {
      return this.codec;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = j60(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = ks.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = ks.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = ks.NormalizedSchema.of(X);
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
  var vK4 = class extends k60 {
    static {
      J5(this, "AwsJson1_0Protocol");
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
  var bK4 = class extends k60 {
    static {
      J5(this, "AwsJson1_1Protocol");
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
  var O60 = j6();
  var G51 = b9();
  var fK4 = yJ();
  var hK4 = class extends O60.HttpBindingProtocol {
    static {
      J5(this, "AwsRestJsonProtocol");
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
          default: G51.SCHEMA.TIMESTAMP_EPOCH_SECONDS
        },
        httpBindings: true,
        jsonName: true
      };
      this.codec = new y60(B);
      this.serializer = new O60.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B);
      this.deserializer = new O60.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B);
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
      let G = G51.NormalizedSchema.of(A.input);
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
          Z.headers["content-length"] = String(fK4.calculateBodyLength(Z.body));
        } catch (I) {}
      }
      return Z;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = j60(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = G51.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = G51.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = G51.NormalizedSchema.of(X);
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
  var gK4 = u4();
  var uK4 = J5(A => {
    if (A == null) {
      return;
    }
    if (typeof A === "object" && "__type" in A) {
      delete A.__type;
    }
    return gK4.expectUnion(A);
  }, "awsExpectUnion");
  var R60 = j6();
  var lk = b9();
  var mK4 = yJ();
  var dK4 = j6();
  var JQ2 = b9();
  var cK4 = u4();
  var lK4 = mB();
  var pK4 = jN();
  var _60 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
      this.stringDeserializer = new dK4.FromStringShapeDeserializer(A);
    }
    static {
      J5(this, "XmlShapeDeserializer");
    }
    stringDeserializer;
    setSerdeContext(A) {
      this.serdeContext = A;
      this.stringDeserializer.setSerdeContext(A);
    }
    read(A, B, Q) {
      let Z = JQ2.NormalizedSchema.of(A);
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
      let I = (this.serdeContext?.utf8Encoder ?? lK4.toUtf8)(B);
      let W = this.parseXml(I);
      return this.readSchema(A, Q ? W[Q] : W);
    }
    readSchema(A, B) {
      let Q = JQ2.NormalizedSchema.of(A);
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
        let B = new pK4.XMLParser({
          attributeNamePrefix: "",
          htmlEntities: true,
          ignoreAttributes: false,
          ignoreDeclaration: true,
          parseTagValue: false,
          trimValues: false,
          tagValueProcessor: J5((I, W) => W.trim() === "" && W.includes(`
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
        return cK4.getValueFromTextNode(Y);
      }
      return {};
    }
  };
  var T60 = j6();
  var sq1 = b9();
  var iK4 = F6();
  var nK4 = u4();
  var aK4 = ck();
  var sK4 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      J5(this, "QueryShapeSerializer");
    }
    buffer;
    write(A, B, Q = "") {
      if (this.buffer === undefined) {
        this.buffer = "";
      }
      let Z = sq1.NormalizedSchema.of(A);
      if (Q && !Q.endsWith(".")) {
        Q += ".";
      }
      if (Z.isBlobSchema()) {
        if (typeof B === "string" || B instanceof Uint8Array) {
          this.writeKey(Q);
          this.writeValue((this.serdeContext?.base64Encoder ?? aK4.toBase64)(B));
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
          this.writeValue(B instanceof iK4.NumericValue ? B.string : String(B));
        }
      } else if (Z.isTimestampSchema()) {
        if (B instanceof Date) {
          this.writeKey(Q);
          switch (T60.determineTimestampFormat(Z, this.settings)) {
            case sq1.SCHEMA.TIMESTAMP_DATE_TIME:
              this.writeValue(B.toISOString().replace(".000Z", "Z"));
              break;
            case sq1.SCHEMA.TIMESTAMP_HTTP_DATE:
              this.writeValue(nK4.dateToUtcString(B));
              break;
            case sq1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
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
      this.buffer += `&${T60.extendedEncodeURIComponent(A)}=`;
    }
    writeValue(A) {
      this.buffer += T60.extendedEncodeURIComponent(A);
    }
  };
  var CQ2 = class extends R60.RpcProtocol {
    constructor(A) {
      super({
        defaultNamespace: A.defaultNamespace
      });
      this.options = A;
      let B = {
        timestampFormat: {
          useTrait: true,
          default: lk.SCHEMA.TIMESTAMP_DATE_TIME
        },
        httpBindings: false,
        xmlNamespace: A.xmlNamespace,
        serviceNamespace: A.defaultNamespace,
        serializeEmptyLists: true
      };
      this.serializer = new sK4(B);
      this.deserializer = new _60(B);
    }
    static {
      J5(this, "AwsQueryProtocol");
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
      if (lk.deref(A.input) === "unit" || !Z.body) {
        Z.body = "";
      }
      Z.body = `Action=${A.name.split("#")[1]}&Version=${this.options.version}${Z.body}`;
      if (Z.body.endsWith("&")) {
        Z.body = Z.body.slice(-1);
      }
      try {
        Z.headers["content-length"] = String(mK4.calculateBodyLength(Z.body));
      } catch (G) {}
      return Z;
    }
    async deserializeResponse(A, B, Q) {
      let Z = this.deserializer;
      let G = lk.NormalizedSchema.of(A.output);
      let Y = {};
      if (Q.statusCode >= 300) {
        let X = await R60.collectBody(Q.body, B);
        if (X.byteLength > 0) {
          Object.assign(Y, await Z.read(lk.SCHEMA.DOCUMENT, X));
        }
        await this.handleError(A, B, Q, Y, this.deserializeMetadata(Q));
      }
      for (let X in Q.headers) {
        let F = Q.headers[X];
        delete Q.headers[X];
        Q.headers[X.toLowerCase()] = F;
      }
      let I = G.isStructSchema() && this.useNestedResult() ? A.name.split("#")[1] + "Result" : undefined;
      let W = await R60.collectBody(Q.body, B);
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
      let X = lk.TypeRegistry.for(I);
      let F;
      try {
        F = X.find(D => lk.NormalizedSchema.of(D).getMergedTraits().awsQueryError?.[0] === W);
        if (!F) {
          F = X.getSchema(Y);
        }
      } catch (D) {
        let C = lk.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (C) {
          let w = C.ctor;
          throw Object.assign(new w(W), J);
        }
        throw new Error(W);
      }
      let V = lk.NormalizedSchema.of(F);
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
  var rK4 = class extends CQ2 {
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
      J5(this, "AwsEc2QueryProtocol");
    }
    useNestedResult() {
      return false;
    }
  };
  var P60 = j6();
  var Y51 = b9();
  var oK4 = yJ();
  var tK4 = u4();
  var eK4 = jN();
  var UQ2 = J5((A, B) => HQ2(A, B).then(Q => {
    if (Q.length) {
      let Z = new eK4.XMLParser({
        attributeNamePrefix: "",
        htmlEntities: true,
        ignoreAttributes: false,
        ignoreDeclaration: true,
        parseTagValue: false,
        trimValues: false,
        tagValueProcessor: J5((J, X) => X.trim() === "" && X.includes(`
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
      return tK4.getValueFromTextNode(W);
    }
    return {};
  }), "parseXmlBody");
  var AH4 = J5(async (A, B) => {
    let Q = await UQ2(A, B);
    if (Q.Error) {
      Q.Error.message = Q.Error.message ?? Q.Error.Message;
    }
    return Q;
  }, "parseXmlErrorBody");
  var EQ2 = J5((A, B) => {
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
  var KL = j91();
  var Mg = b9();
  var BH4 = F6();
  var XQ2 = u4();
  var FQ2 = ck();
  var $Q2 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      J5(this, "XmlShapeSerializer");
    }
    stringBuffer;
    byteBuffer;
    buffer;
    write(A, B) {
      let Q = Mg.NormalizedSchema.of(A);
      if (Q.isStringSchema() && typeof B === "string") {
        this.stringBuffer = B;
      } else if (Q.isBlobSchema()) {
        this.byteBuffer = "byteLength" in B ? B : (this.serdeContext?.base64Decoder ?? FQ2.fromBase64)(B);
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
      let Y = KL.XmlNode.of(G);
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
            let V = KL.XmlNode.of(X.getMergedTraits().xmlName ?? X.getMemberName());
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
      let V = J5((K, H) => {
        if (Y.isListSchema()) {
          this.writeList(Y, Array.isArray(H) ? H : [H], K, F);
        } else if (Y.isMapSchema()) {
          this.writeMap(Y, H, K, F);
        } else if (Y.isStructSchema()) {
          let z = this.writeStruct(Y, H, F);
          K.addChildNode(z.withName(J ? G.xmlName ?? A.getMemberName() : I.xmlName ?? "member"));
        } else {
          let z = KL.XmlNode.of(J ? G.xmlName ?? A.getMemberName() : I.xmlName ?? "member");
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
        let K = KL.XmlNode.of(G.xmlName ?? A.getMemberName());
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
      let C = J5((w, L, N) => {
        let T = KL.XmlNode.of(J, L);
        let [M, P] = this.getXmlnsAttribute(I, D);
        if (P) {
          T.addAttribute(M, P);
        }
        w.addChildNode(T);
        let _ = KL.XmlNode.of(V);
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
            let N = KL.XmlNode.of(Y.xmlName ?? A.getMemberName());
            C(N, w, L);
            Q.addChildNode(N);
          }
        }
      } else {
        let w;
        if (!G) {
          w = KL.XmlNode.of(Y.xmlName ?? A.getMemberName());
          if (D) {
            w.addAttribute(z, D);
          }
          Q.addChildNode(w);
        }
        for (let [L, N] of Object.entries(B)) {
          if (K || N != null) {
            let T = KL.XmlNode.of("entry");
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
      let Q = Mg.NormalizedSchema.of(A);
      let Z = null;
      if (B && typeof B === "object") {
        if (Q.isBlobSchema()) {
          Z = (this.serdeContext?.base64Encoder ?? FQ2.toBase64)(B);
        } else if (Q.isTimestampSchema() && B instanceof Date) {
          let G = this.settings.timestampFormat;
          switch (G.useTrait ? Q.getSchema() === Mg.SCHEMA.TIMESTAMP_DEFAULT ? G.default : Q.getSchema() ?? G.default : G.default) {
            case Mg.SCHEMA.TIMESTAMP_DATE_TIME:
              Z = B.toISOString().replace(".000Z", "Z");
              break;
            case Mg.SCHEMA.TIMESTAMP_HTTP_DATE:
              Z = XQ2.dateToUtcString(B);
              break;
            case Mg.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
              Z = String(B.getTime() / 1000);
              break;
            default:
              console.warn("Missing timestamp format, using http date", B);
              Z = XQ2.dateToUtcString(B);
              break;
          }
        } else if (Q.isBigDecimalSchema() && B) {
          if (B instanceof BH4.NumericValue) {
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
      let Y = Mg.NormalizedSchema.of(A);
      let I = new KL.XmlText(G);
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
  var wQ2 = class extends Og {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      J5(this, "XmlCodec");
    }
    createSerializer() {
      let A = new $Q2(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
    createDeserializer() {
      let A = new _60(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
  };
  var QH4 = class extends P60.HttpBindingProtocol {
    static {
      J5(this, "AwsRestXmlProtocol");
    }
    codec;
    serializer;
    deserializer;
    constructor(A) {
      super(A);
      let B = {
        timestampFormat: {
          useTrait: true,
          default: Y51.SCHEMA.TIMESTAMP_DATE_TIME
        },
        httpBindings: true,
        xmlNamespace: A.xmlNamespace,
        serviceNamespace: A.defaultNamespace
      };
      this.codec = new wQ2(B);
      this.serializer = new P60.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B);
      this.deserializer = new P60.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B);
    }
    getPayloadCodec() {
      return this.codec;
    }
    getShapeId() {
      return "aws.protocols#restXml";
    }
    async serializeRequest(A, B, Q) {
      let Z = await super.serializeRequest(A, B, Q);
      let G = Y51.NormalizedSchema.of(A.input);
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
          Z.headers["content-length"] = String(oK4.calculateBodyLength(Z.body));
        } catch (I) {}
      }
      return Z;
    }
    async deserializeResponse(A, B, Q) {
      return super.deserializeResponse(A, B, Q);
    }
    async handleError(A, B, Q, Z, G) {
      let Y = EQ2(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = Y51.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = Y51.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = Y51.NormalizedSchema.of(X);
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