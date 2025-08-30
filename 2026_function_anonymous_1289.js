(mT8, LC2) => {
  var {
    defineProperty: FM1,
    getOwnPropertyDescriptor: rg4,
    getOwnPropertyNames: og4
  } = Object;
  var tg4 = Object.prototype.hasOwnProperty;
  var V5 = (A, B) => FM1(A, "name", {
    value: B,
    configurable: true
  });
  var eg4 = (A, B) => {
    for (var Q in B) {
      FM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Au4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of og4(B)) {
        if (!tg4.call(A, G) && G !== Q) {
          FM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = rg4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Bu4 = A => Au4(FM1({}, "__esModule", {
    value: true
  }), A);
  var HC2 = {};
  eg4(HC2, {
    AwsEc2QueryProtocol: () => ju4,
    AwsJson1_0Protocol: () => Du4,
    AwsJson1_1Protocol: () => Cu4,
    AwsJsonRpcProtocol: () => oZ0,
    AwsQueryProtocol: () => EC2,
    AwsRestJsonProtocol: () => Eu4,
    AwsRestXmlProtocol: () => bu4,
    JsonCodec: () => rZ0,
    JsonShapeDeserializer: () => CC2,
    JsonShapeSerializer: () => UC2,
    XmlCodec: () => NC2,
    XmlShapeDeserializer: () => tZ0,
    XmlShapeSerializer: () => qC2,
    _toBool: () => Zu4,
    _toNum: () => Gu4,
    _toStr: () => Qu4,
    awsExpectUnion: () => wu4,
    loadRestJsonErrorCode: () => sZ0,
    loadRestXmlErrorCode: () => wC2,
    parseJsonBody: () => aZ0,
    parseJsonErrorBody: () => Fu4,
    parseXmlBody: () => $C2,
    parseXmlErrorBody: () => xu4
  });
  LC2.exports = Bu4(HC2);
  var Qu4 = V5(A => {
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
  var Zu4 = V5(A => {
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
  var Gu4 = V5(A => {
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
  var Yu4 = j6();
  var mr = b9();
  var Iu4 = yJ();
  var ng = class {
    static {
      V5(this, "SerdeContextConfig");
    }
    serdeContext;
    setSerdeContext(A) {
      this.serdeContext = A;
    }
  };
  var s51 = b9();
  var dr = F6();
  var Wu4 = pg();
  var Ju4 = F6();
  function zC2(A, B, Q) {
    if (Q?.source) {
      let Z = Q.source;
      if (typeof B === "number") {
        if (B > Number.MAX_SAFE_INTEGER || B < Number.MIN_SAFE_INTEGER || Z !== String(B)) {
          if (Z.includes(".")) {
            return new Ju4.NumericValue(Z, "bigDecimal");
          } else {
            return BigInt(Z);
          }
        }
      }
    }
    return B;
  }
  V5(zC2, "jsonReviver");
  var Xu4 = k5();
  var DC2 = V5((A, B) => Xu4.collectBody(A, B).then(Q => B.utf8Encoder(Q)), "collectBodyString");
  var aZ0 = V5((A, B) => DC2(A, B).then(Q => {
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
  var Fu4 = V5(async (A, B) => {
    let Q = await aZ0(A, B);
    Q.message = Q.message ?? Q.Message;
    return Q;
  }, "parseJsonErrorBody");
  var sZ0 = V5((A, B) => {
    let Q = V5((Y, I) => Object.keys(Y).find(W => W.toLowerCase() === I.toLowerCase()), "findKey");
    let Z = V5(Y => {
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
  var CC2 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      V5(this, "JsonShapeDeserializer");
    }
    async read(A, B) {
      return this._read(A, typeof B === "string" ? JSON.parse(B, zC2) : await aZ0(B, this.serdeContext));
    }
    readObject(A, B) {
      return this._read(A, B);
    }
    _read(A, B) {
      let Q = B !== null && typeof B === "object";
      let Z = s51.NormalizedSchema.of(A);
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
        return Wu4.fromBase64(B);
      }
      let G = Z.getMergedTraits().mediaType;
      if (Z.isStringSchema() && typeof B === "string" && G) {
        if (G === "application/json" || G.endsWith("+json")) {
          return dr.LazyJsonString.from(B);
        }
      }
      if (Z.isTimestampSchema()) {
        let Y = this.settings.timestampFormat;
        switch (Y.useTrait ? Z.getSchema() === s51.SCHEMA.TIMESTAMP_DEFAULT ? Y.default : Z.getSchema() ?? Y.default : Y.default) {
          case s51.SCHEMA.TIMESTAMP_DATE_TIME:
            return dr.parseRfc3339DateTimeWithOffset(B);
          case s51.SCHEMA.TIMESTAMP_HTTP_DATE:
            return dr.parseRfc7231DateTime(B);
          case s51.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
            return dr.parseEpochTimestamp(B);
          default:
            console.warn("Missing timestamp format, parsing value with Date constructor:", B);
            return new Date(B);
        }
      }
      if (Z.isBigIntegerSchema() && (typeof B === "number" || typeof B === "string")) {
        return BigInt(B);
      }
      if (Z.isBigDecimalSchema() && B != null) {
        if (B instanceof dr.NumericValue) {
          return B;
        }
        return new dr.NumericValue(String(B), "bigDecimal");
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
  var cr = b9();
  var Vu4 = F6();
  var Ku4 = F6();
  var Hu4 = F6();
  var XC2 = String.fromCharCode(925);
  var zu4 = class {
    static {
      V5(this, "JsonReplacer");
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
        if (B instanceof Hu4.NumericValue) {
          let Q = `${XC2 + NaN + this.counter++}_${B.string}`;
          this.values.set(`"${Q}"`, B.string);
          return Q;
        }
        if (typeof B === "bigint") {
          let Q = B.toString();
          let Z = `${XC2 + "b" + this.counter++}_${Q}`;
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
  var UC2 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      V5(this, "JsonShapeSerializer");
    }
    buffer;
    rootSchema;
    write(A, B) {
      this.rootSchema = cr.NormalizedSchema.of(A);
      this.buffer = this._write(this.rootSchema, B);
    }
    flush() {
      if (this.rootSchema?.isStructSchema() || this.rootSchema?.isDocumentSchema()) {
        let A = new zu4();
        return A.replaceInJson(JSON.stringify(this.buffer, A.createReplacer(), 0));
      }
      return this.buffer;
    }
    _write(A, B, Q) {
      let Z = B !== null && typeof B === "object";
      let G = cr.NormalizedSchema.of(A);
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
        switch (I.useTrait ? G.getSchema() === cr.SCHEMA.TIMESTAMP_DEFAULT ? I.default : G.getSchema() ?? I.default : I.default) {
          case cr.SCHEMA.TIMESTAMP_DATE_TIME:
            return B.toISOString().replace(".000Z", "Z");
          case cr.SCHEMA.TIMESTAMP_HTTP_DATE:
            return Vu4.dateToUtcString(B);
          case cr.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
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
          return Ku4.LazyJsonString.from(B);
        }
      }
      return B;
    }
  };
  var rZ0 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      V5(this, "JsonCodec");
    }
    createSerializer() {
      let A = new UC2(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
    createDeserializer() {
      let A = new CC2(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
  };
  var oZ0 = class extends Yu4.RpcProtocol {
    static {
      V5(this, "AwsJsonRpcProtocol");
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
      this.codec = new rZ0({
        timestampFormat: {
          useTrait: true,
          default: mr.SCHEMA.TIMESTAMP_EPOCH_SECONDS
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
        "x-amz-target": (this.getJsonRpcVersion() === "1.0" ? "JsonRpc10." : "JsonProtocol.") + mr.NormalizedSchema.of(A).getName()
      });
      if (mr.deref(A.input) === "unit" || !Z.body) {
        Z.body = "{}";
      }
      try {
        Z.headers["content-length"] = String(Iu4.calculateBodyLength(Z.body));
      } catch (G) {}
      return Z;
    }
    getPayloadCodec() {
      return this.codec;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = sZ0(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = mr.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = mr.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = mr.NormalizedSchema.of(X);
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
  var Du4 = class extends oZ0 {
    static {
      V5(this, "AwsJson1_0Protocol");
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
  var Cu4 = class extends oZ0 {
    static {
      V5(this, "AwsJson1_1Protocol");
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
  var lZ0 = j6();
  var r51 = b9();
  var Uu4 = yJ();
  var Eu4 = class extends lZ0.HttpBindingProtocol {
    static {
      V5(this, "AwsRestJsonProtocol");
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
          default: r51.SCHEMA.TIMESTAMP_EPOCH_SECONDS
        },
        httpBindings: true,
        jsonName: true
      };
      this.codec = new rZ0(B);
      this.serializer = new lZ0.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B);
      this.deserializer = new lZ0.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B);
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
      let G = r51.NormalizedSchema.of(A.input);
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
          Z.headers["content-length"] = String(Uu4.calculateBodyLength(Z.body));
        } catch (I) {}
      }
      return Z;
    }
    async handleError(A, B, Q, Z, G) {
      let Y = sZ0(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = r51.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = r51.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = r51.NormalizedSchema.of(X);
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
  var $u4 = k5();
  var wu4 = V5(A => {
    if (A == null) {
      return;
    }
    if (typeof A === "object" && "__type" in A) {
      delete A.__type;
    }
    return $u4.expectUnion(A);
  }, "awsExpectUnion");
  var pZ0 = j6();
  var X_ = b9();
  var qu4 = yJ();
  var Nu4 = j6();
  var FC2 = b9();
  var Lu4 = k5();
  var Mu4 = mB();
  var Ou4 = jN();
  var tZ0 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
      this.stringDeserializer = new Nu4.FromStringShapeDeserializer(A);
    }
    static {
      V5(this, "XmlShapeDeserializer");
    }
    stringDeserializer;
    setSerdeContext(A) {
      this.serdeContext = A;
      this.stringDeserializer.setSerdeContext(A);
    }
    read(A, B, Q) {
      let Z = FC2.NormalizedSchema.of(A);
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
      let I = (this.serdeContext?.utf8Encoder ?? Mu4.toUtf8)(B);
      let W = this.parseXml(I);
      return this.readSchema(A, Q ? W[Q] : W);
    }
    readSchema(A, B) {
      let Q = FC2.NormalizedSchema.of(A);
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
        let B = new Ou4.XMLParser({
          attributeNamePrefix: "",
          htmlEntities: true,
          ignoreAttributes: false,
          ignoreDeclaration: true,
          parseTagValue: false,
          trimValues: false,
          tagValueProcessor: V5((I, W) => W.trim() === "" && W.includes(`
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
        return Lu4.getValueFromTextNode(Y);
      }
      return {};
    }
  };
  var iZ0 = j6();
  var XM1 = b9();
  var Ru4 = F6();
  var Tu4 = k5();
  var Pu4 = pg();
  var Su4 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      V5(this, "QueryShapeSerializer");
    }
    buffer;
    write(A, B, Q = "") {
      if (this.buffer === undefined) {
        this.buffer = "";
      }
      let Z = XM1.NormalizedSchema.of(A);
      if (Q && !Q.endsWith(".")) {
        Q += ".";
      }
      if (Z.isBlobSchema()) {
        if (typeof B === "string" || B instanceof Uint8Array) {
          this.writeKey(Q);
          this.writeValue((this.serdeContext?.base64Encoder ?? Pu4.toBase64)(B));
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
          this.writeValue(B instanceof Ru4.NumericValue ? B.string : String(B));
        }
      } else if (Z.isTimestampSchema()) {
        if (B instanceof Date) {
          this.writeKey(Q);
          switch (iZ0.determineTimestampFormat(Z, this.settings)) {
            case XM1.SCHEMA.TIMESTAMP_DATE_TIME:
              this.writeValue(B.toISOString().replace(".000Z", "Z"));
              break;
            case XM1.SCHEMA.TIMESTAMP_HTTP_DATE:
              this.writeValue(Tu4.dateToUtcString(B));
              break;
            case XM1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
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
      this.buffer += `&${iZ0.extendedEncodeURIComponent(A)}=`;
    }
    writeValue(A) {
      this.buffer += iZ0.extendedEncodeURIComponent(A);
    }
  };
  var EC2 = class extends pZ0.RpcProtocol {
    constructor(A) {
      super({
        defaultNamespace: A.defaultNamespace
      });
      this.options = A;
      let B = {
        timestampFormat: {
          useTrait: true,
          default: X_.SCHEMA.TIMESTAMP_DATE_TIME
        },
        httpBindings: false,
        xmlNamespace: A.xmlNamespace,
        serviceNamespace: A.defaultNamespace,
        serializeEmptyLists: true
      };
      this.serializer = new Su4(B);
      this.deserializer = new tZ0(B);
    }
    static {
      V5(this, "AwsQueryProtocol");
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
      if (X_.deref(A.input) === "unit" || !Z.body) {
        Z.body = "";
      }
      Z.body = `Action=${A.name.split("#")[1]}&Version=${this.options.version}${Z.body}`;
      if (Z.body.endsWith("&")) {
        Z.body = Z.body.slice(-1);
      }
      try {
        Z.headers["content-length"] = String(qu4.calculateBodyLength(Z.body));
      } catch (G) {}
      return Z;
    }
    async deserializeResponse(A, B, Q) {
      let Z = this.deserializer;
      let G = X_.NormalizedSchema.of(A.output);
      let Y = {};
      if (Q.statusCode >= 300) {
        let X = await pZ0.collectBody(Q.body, B);
        if (X.byteLength > 0) {
          Object.assign(Y, await Z.read(X_.SCHEMA.DOCUMENT, X));
        }
        await this.handleError(A, B, Q, Y, this.deserializeMetadata(Q));
      }
      for (let X in Q.headers) {
        let F = Q.headers[X];
        delete Q.headers[X];
        Q.headers[X.toLowerCase()] = F;
      }
      let I = G.isStructSchema() && this.useNestedResult() ? A.name.split("#")[1] + "Result" : undefined;
      let W = await pZ0.collectBody(Q.body, B);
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
      let X = X_.TypeRegistry.for(I);
      let F;
      try {
        F = X.find(D => X_.NormalizedSchema.of(D).getMergedTraits().awsQueryError?.[0] === W);
        if (!F) {
          F = X.getSchema(Y);
        }
      } catch (D) {
        let C = X_.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (C) {
          let w = C.ctor;
          throw Object.assign(new w(W), J);
        }
        throw new Error(W);
      }
      let V = X_.NormalizedSchema.of(F);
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
  var ju4 = class extends EC2 {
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
      V5(this, "AwsEc2QueryProtocol");
    }
    useNestedResult() {
      return false;
    }
  };
  var nZ0 = j6();
  var o51 = b9();
  var yu4 = yJ();
  var ku4 = k5();
  var _u4 = jN();
  var $C2 = V5((A, B) => DC2(A, B).then(Q => {
    if (Q.length) {
      let Z = new _u4.XMLParser({
        attributeNamePrefix: "",
        htmlEntities: true,
        ignoreAttributes: false,
        ignoreDeclaration: true,
        parseTagValue: false,
        trimValues: false,
        tagValueProcessor: V5((J, X) => X.trim() === "" && X.includes(`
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
      return ku4.getValueFromTextNode(W);
    }
    return {};
  }), "parseXmlBody");
  var xu4 = V5(async (A, B) => {
    let Q = await $C2(A, B);
    if (Q.Error) {
      Q.Error.message = Q.Error.message ?? Q.Error.Message;
    }
    return Q;
  }, "parseXmlErrorBody");
  var wC2 = V5((A, B) => {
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
  var RL = j91();
  var ig = b9();
  var vu4 = F6();
  var VC2 = k5();
  var KC2 = pg();
  var qC2 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      V5(this, "XmlShapeSerializer");
    }
    stringBuffer;
    byteBuffer;
    buffer;
    write(A, B) {
      let Q = ig.NormalizedSchema.of(A);
      if (Q.isStringSchema() && typeof B === "string") {
        this.stringBuffer = B;
      } else if (Q.isBlobSchema()) {
        this.byteBuffer = "byteLength" in B ? B : (this.serdeContext?.base64Decoder ?? KC2.fromBase64)(B);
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
      let Y = RL.XmlNode.of(G);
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
            let V = RL.XmlNode.of(X.getMergedTraits().xmlName ?? X.getMemberName());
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
      let V = V5((K, H) => {
        if (Y.isListSchema()) {
          this.writeList(Y, Array.isArray(H) ? H : [H], K, F);
        } else if (Y.isMapSchema()) {
          this.writeMap(Y, H, K, F);
        } else if (Y.isStructSchema()) {
          let z = this.writeStruct(Y, H, F);
          K.addChildNode(z.withName(J ? G.xmlName ?? A.getMemberName() : I.xmlName ?? "member"));
        } else {
          let z = RL.XmlNode.of(J ? G.xmlName ?? A.getMemberName() : I.xmlName ?? "member");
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
        let K = RL.XmlNode.of(G.xmlName ?? A.getMemberName());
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
      let C = V5((w, L, N) => {
        let T = RL.XmlNode.of(J, L);
        let [M, P] = this.getXmlnsAttribute(I, D);
        if (P) {
          T.addAttribute(M, P);
        }
        w.addChildNode(T);
        let _ = RL.XmlNode.of(V);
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
            let N = RL.XmlNode.of(Y.xmlName ?? A.getMemberName());
            C(N, w, L);
            Q.addChildNode(N);
          }
        }
      } else {
        let w;
        if (!G) {
          w = RL.XmlNode.of(Y.xmlName ?? A.getMemberName());
          if (D) {
            w.addAttribute(z, D);
          }
          Q.addChildNode(w);
        }
        for (let [L, N] of Object.entries(B)) {
          if (K || N != null) {
            let T = RL.XmlNode.of("entry");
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
      let Q = ig.NormalizedSchema.of(A);
      let Z = null;
      if (B && typeof B === "object") {
        if (Q.isBlobSchema()) {
          Z = (this.serdeContext?.base64Encoder ?? KC2.toBase64)(B);
        } else if (Q.isTimestampSchema() && B instanceof Date) {
          let G = this.settings.timestampFormat;
          switch (G.useTrait ? Q.getSchema() === ig.SCHEMA.TIMESTAMP_DEFAULT ? G.default : Q.getSchema() ?? G.default : G.default) {
            case ig.SCHEMA.TIMESTAMP_DATE_TIME:
              Z = B.toISOString().replace(".000Z", "Z");
              break;
            case ig.SCHEMA.TIMESTAMP_HTTP_DATE:
              Z = VC2.dateToUtcString(B);
              break;
            case ig.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
              Z = String(B.getTime() / 1000);
              break;
            default:
              console.warn("Missing timestamp format, using http date", B);
              Z = VC2.dateToUtcString(B);
              break;
          }
        } else if (Q.isBigDecimalSchema() && B) {
          if (B instanceof vu4.NumericValue) {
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
      let Y = ig.NormalizedSchema.of(A);
      let I = new RL.XmlText(G);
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
  var NC2 = class extends ng {
    constructor(A) {
      super();
      this.settings = A;
    }
    static {
      V5(this, "XmlCodec");
    }
    createSerializer() {
      let A = new qC2(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
    createDeserializer() {
      let A = new tZ0(this.settings);
      A.setSerdeContext(this.serdeContext);
      return A;
    }
  };
  var bu4 = class extends nZ0.HttpBindingProtocol {
    static {
      V5(this, "AwsRestXmlProtocol");
    }
    codec;
    serializer;
    deserializer;
    constructor(A) {
      super(A);
      let B = {
        timestampFormat: {
          useTrait: true,
          default: o51.SCHEMA.TIMESTAMP_DATE_TIME
        },
        httpBindings: true,
        xmlNamespace: A.xmlNamespace,
        serviceNamespace: A.defaultNamespace
      };
      this.codec = new NC2(B);
      this.serializer = new nZ0.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B);
      this.deserializer = new nZ0.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B);
    }
    getPayloadCodec() {
      return this.codec;
    }
    getShapeId() {
      return "aws.protocols#restXml";
    }
    async serializeRequest(A, B, Q) {
      let Z = await super.serializeRequest(A, B, Q);
      let G = o51.NormalizedSchema.of(A.input);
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
          Z.headers["content-length"] = String(yu4.calculateBodyLength(Z.body));
        } catch (I) {}
      }
      return Z;
    }
    async deserializeResponse(A, B, Q) {
      return super.deserializeResponse(A, B, Q);
    }
    async handleError(A, B, Q, Z, G) {
      let Y = wC2(Q, Z) ?? "Unknown";
      let I = this.options.defaultNamespace;
      let W = Y;
      if (Y.includes("#")) {
        [I, W] = Y.split("#");
      }
      let J = o51.TypeRegistry.for(I);
      let X;
      try {
        X = J.getSchema(Y);
      } catch (z) {
        let D = o51.TypeRegistry.for("smithy.ts.sdk.synthetic." + I).getBaseException();
        if (D) {
          let C = D.ctor;
          throw Object.assign(new C(W), Z);
        }
        throw new Error(W);
      }
      let F = o51.NormalizedSchema.of(X);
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