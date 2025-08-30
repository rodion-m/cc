(sF8, XCA) => {
  var {
    defineProperty: Wt1,
    getOwnPropertyDescriptor: mK9,
    getOwnPropertyNames: dK9
  } = Object;
  var cK9 = Object.prototype.hasOwnProperty;
  var lK9 = (A, B) => {
    for (var Q in B) {
      Wt1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var pK9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of dK9(B)) {
        if (!cK9.call(A, G) && G !== Q) {
          Wt1(A, G, {
            get: () => B[G],
            enumerable: !(Z = mK9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var iK9 = A => pK9(Wt1({}, "__esModule", {
    value: true
  }), A);
  var GCA = {};
  lK9(GCA, {
    ErrorSchema: () => JCA,
    ListSchema: () => Jt1,
    MapSchema: () => Xt1,
    NormalizedSchema: () => YH9,
    OperationSchema: () => WCA,
    SCHEMA: () => rG,
    Schema: () => Qn,
    SimpleSchema: () => Ft1,
    StructureSchema: () => iD1,
    TypeRegistry: () => Oh,
    deref: () => U91,
    deserializerMiddlewareOption: () => YCA,
    error: () => ZH9,
    getSchemaSerdePlugin: () => tK9,
    list: () => eK9,
    map: () => AH9,
    op: () => BH9,
    serializerMiddlewareOption: () => ICA,
    sim: () => GH9,
    struct: () => QH9
  });
  XCA.exports = iK9(GCA);
  var U91 = A => {
    if (typeof A === "function") {
      return A();
    }
    return A;
  };
  var nK9 = Mh();
  var aK9 = D8();
  var sK9 = A => (B, Q) => async Z => {
    let {
      response: G
    } = await B(Z);
    let {
      operationSchema: Y
    } = aK9.getSmithyContext(Q);
    try {
      let I = await A.protocol.deserializeResponse(Y, {
        ...A,
        ...Q
      }, G);
      return {
        response: G,
        output: I
      };
    } catch (I) {
      Object.defineProperty(I, "$response", {
        value: G
      });
      if (!("$metadata" in I)) {
        try {
          I.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`;
        } catch (J) {
          if (!Q.logger || Q.logger?.constructor?.name === "NoOpLogger") {
            console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
          } else {
            Q.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
          }
        }
        if (typeof I.$responseBodyText !== "undefined") {
          if (I.$response) {
            I.$response.body = I.$responseBodyText;
          }
        }
        try {
          if (nK9.HttpResponse.isInstance(G)) {
            let {
              headers: J = {}
            } = G;
            let X = Object.entries(J);
            I.$metadata = {
              httpStatusCode: G.statusCode,
              requestId: It1(/^x-[\w-]+-request-?id$/, X),
              extendedRequestId: It1(/^x-[\w-]+-id-2$/, X),
              cfId: It1(/^x-[\w-]+-cf-id$/, X)
            };
          }
        } catch (J) {}
      }
      throw I;
    }
  };
  var It1 = (A, B) => {
    return (B.find(([Q]) => {
      return Q.match(A);
    }) || [undefined, undefined])[1];
  };
  var rK9 = D8();
  var oK9 = A => (B, Q) => async Z => {
    let {
      operationSchema: G
    } = rK9.getSmithyContext(Q);
    let Y = Q.endpointV2?.url && A.urlParser ? async () => A.urlParser(Q.endpointV2.url) : A.endpoint;
    let I = await A.protocol.serializeRequest(G, Z.input, {
      ...A,
      ...Q,
      endpoint: Y
    });
    return B({
      ...Z,
      request: I
    });
  };
  var YCA = {
    name: "deserializerMiddleware",
    step: "deserialize",
    tags: ["DESERIALIZER"],
    override: true
  };
  var ICA = {
    name: "serializerMiddleware",
    step: "serialize",
    tags: ["SERIALIZER"],
    override: true
  };
  function tK9(A) {
    return {
      applyToStack: B => {
        B.add(oK9(A), ICA);
        B.add(sK9(A), YCA);
        A.protocol.setSerdeContext(A);
      }
    };
  }
  var Oh = class A {
    constructor(B, Q = new Map()) {
      this.namespace = B;
      this.schemas = Q;
    }
    static {
      this.registries = new Map();
    }
    static for(B) {
      if (!A.registries.has(B)) {
        A.registries.set(B, new A(B));
      }
      return A.registries.get(B);
    }
    register(B, Q) {
      let Z = this.normalizeShapeId(B);
      A.for(this.getNamespace(B)).schemas.set(Z, Q);
    }
    getSchema(B) {
      let Q = this.normalizeShapeId(B);
      if (!this.schemas.has(Q)) {
        throw new Error(`@smithy/core/schema - schema not found for ${Q}`);
      }
      return this.schemas.get(Q);
    }
    getBaseException() {
      for (let [B, Q] of this.schemas.entries()) {
        if (B.startsWith("smithy.ts.sdk.synthetic.") && B.endsWith("ServiceException")) {
          return Q;
        }
      }
      return;
    }
    find(B) {
      return [...this.schemas.values()].find(B);
    }
    destroy() {
      A.registries.delete(this.namespace);
      this.schemas.clear();
    }
    normalizeShapeId(B) {
      if (B.includes("#")) {
        return B;
      }
      return this.namespace + "#" + B;
    }
    getNamespace(B) {
      return this.normalizeShapeId(B).split("#")[0];
    }
  };
  var Qn = class {
    constructor(A, B) {
      this.name = A;
      this.traits = B;
    }
  };
  var Jt1 = class extends Qn {
    constructor(A, B, Q) {
      super(A, B);
      this.name = A;
      this.traits = B;
      this.valueSchema = Q;
    }
  };
  function eK9(A, B, Q = {}, Z) {
    let G = new Jt1(A + "#" + B, Q, typeof Z === "function" ? Z() : Z);
    Oh.for(A).register(B, G);
    return G;
  }
  var Xt1 = class extends Qn {
    constructor(A, B, Q, Z) {
      super(A, B);
      this.name = A;
      this.traits = B;
      this.keySchema = Q;
      this.valueSchema = Z;
    }
  };
  function AH9(A, B, Q = {}, Z, G) {
    let Y = new Xt1(A + "#" + B, Q, Z, typeof G === "function" ? G() : G);
    Oh.for(A).register(B, Y);
    return Y;
  }
  var WCA = class extends Qn {
    constructor(A, B, Q, Z) {
      super(A, B);
      this.name = A;
      this.traits = B;
      this.input = Q;
      this.output = Z;
    }
  };
  function BH9(A, B, Q = {}, Z, G) {
    let Y = new WCA(A + "#" + B, Q, Z, G);
    Oh.for(A).register(B, Y);
    return Y;
  }
  var iD1 = class extends Qn {
    constructor(A, B, Q, Z) {
      super(A, B);
      this.name = A;
      this.traits = B;
      this.memberNames = Q;
      this.memberList = Z;
      this.members = {};
      for (let G = 0; G < Q.length; ++G) {
        this.members[Q[G]] = Array.isArray(Z[G]) ? Z[G] : [Z[G], 0];
      }
    }
  };
  function QH9(A, B, Q, Z, G) {
    let Y = new iD1(A + "#" + B, Q, Z, G);
    Oh.for(A).register(B, Y);
    return Y;
  }
  var JCA = class extends iD1 {
    constructor(A, B, Q, Z, G) {
      super(A, B, Q, Z);
      this.name = A;
      this.traits = B;
      this.memberNames = Q;
      this.memberList = Z;
      this.ctor = G;
    }
  };
  function ZH9(A, B, Q = {}, Z, G, Y) {
    let I = new JCA(A + "#" + B, Q, Z, G, Y);
    Oh.for(A).register(B, I);
    return I;
  }
  var rG = {
    BLOB: 21,
    STREAMING_BLOB: 42,
    BOOLEAN: 2,
    STRING: 0,
    NUMERIC: 1,
    BIG_INTEGER: 17,
    BIG_DECIMAL: 19,
    DOCUMENT: 15,
    TIMESTAMP_DEFAULT: 4,
    TIMESTAMP_DATE_TIME: 5,
    TIMESTAMP_HTTP_DATE: 6,
    TIMESTAMP_EPOCH_SECONDS: 7,
    LIST_MODIFIER: 64,
    MAP_MODIFIER: 128
  };
  var Ft1 = class extends Qn {
    constructor(A, B, Q) {
      super(A, Q);
      this.name = A;
      this.schemaRef = B;
      this.traits = Q;
    }
  };
  function GH9(A, B, Q, Z) {
    let G = new Ft1(A + "#" + B, Q, Z);
    Oh.for(A).register(B, G);
    return G;
  }
  var YH9 = class A {
    constructor(B, Q) {
      this.ref = B;
      this.memberName = Q;
      let Z = [];
      let G = B;
      let Y = B;
      this._isMemberSchema = false;
      while (Array.isArray(G)) {
        Z.push(G[1]);
        G = G[0];
        Y = U91(G);
        this._isMemberSchema = true;
      }
      if (Z.length > 0) {
        this.memberTraits = {};
        for (let I = Z.length - 1; I >= 0; --I) {
          let W = Z[I];
          Object.assign(this.memberTraits, A.translateTraits(W));
        }
      } else {
        this.memberTraits = 0;
      }
      if (Y instanceof A) {
        this.name = Y.name;
        this.traits = Y.traits;
        this._isMemberSchema = Y._isMemberSchema;
        this.schema = Y.schema;
        this.memberTraits = Object.assign({}, Y.getMemberTraits(), this.getMemberTraits());
        this.normalizedTraits = undefined;
        this.ref = Y.ref;
        this.memberName = Q ?? Y.memberName;
        return;
      }
      this.schema = U91(Y);
      if (this.schema && typeof this.schema === "object") {
        this.traits = this.schema?.traits ?? {};
      } else {
        this.traits = 0;
      }
      this.name = (typeof this.schema === "object" ? this.schema?.name : undefined) ?? this.memberName ?? this.getSchemaName();
      if (this._isMemberSchema && !Q) {
        throw new Error(`@smithy/core/schema - NormalizedSchema member schema ${this.getName(true)} must initialize with memberName argument.`);
      }
    }
    static of(B, Q) {
      if (B instanceof A) {
        return B;
      }
      return new A(B, Q);
    }
    static translateTraits(B) {
      if (typeof B === "object") {
        return B;
      }
      B = B | 0;
      let Q = {};
      if ((B & 1) === 1) {
        Q.httpLabel = 1;
      }
      if ((B >> 1 & 1) === 1) {
        Q.idempotent = 1;
      }
      if ((B >> 2 & 1) === 1) {
        Q.idempotencyToken = 1;
      }
      if ((B >> 3 & 1) === 1) {
        Q.sensitive = 1;
      }
      if ((B >> 4 & 1) === 1) {
        Q.httpPayload = 1;
      }
      if ((B >> 5 & 1) === 1) {
        Q.httpResponseCode = 1;
      }
      if ((B >> 6 & 1) === 1) {
        Q.httpQueryParams = 1;
      }
      return Q;
    }
    static memberFrom(B, Q) {
      if (B instanceof A) {
        B.memberName = Q;
        B._isMemberSchema = true;
        return B;
      }
      return new A(B, Q);
    }
    getSchema() {
      if (this.schema instanceof A) {
        return this.schema = this.schema.getSchema();
      }
      if (this.schema instanceof Ft1) {
        return U91(this.schema.schemaRef);
      }
      return U91(this.schema);
    }
    getName(B = false) {
      if (!B) {
        if (this.name && this.name.includes("#")) {
          return this.name.split("#")[1];
        }
      }
      return this.name || undefined;
    }
    getMemberName() {
      if (!this.isMemberSchema()) {
        throw new Error(`@smithy/core/schema - cannot get member name on non-member schema: ${this.getName(true)}`);
      }
      return this.memberName;
    }
    isMemberSchema() {
      return this._isMemberSchema;
    }
    isUnitSchema() {
      return this.getSchema() === "unit";
    }
    isListSchema() {
      let B = this.getSchema();
      if (typeof B === "number") {
        return B >= rG.LIST_MODIFIER && B < rG.MAP_MODIFIER;
      }
      return B instanceof Jt1;
    }
    isMapSchema() {
      let B = this.getSchema();
      if (typeof B === "number") {
        return B >= rG.MAP_MODIFIER && B <= 255;
      }
      return B instanceof Xt1;
    }
    isDocumentSchema() {
      return this.getSchema() === rG.DOCUMENT;
    }
    isStructSchema() {
      let B = this.getSchema();
      return B !== null && typeof B === "object" && "members" in B || B instanceof iD1;
    }
    isBlobSchema() {
      return this.getSchema() === rG.BLOB || this.getSchema() === rG.STREAMING_BLOB;
    }
    isTimestampSchema() {
      let B = this.getSchema();
      return typeof B === "number" && B >= rG.TIMESTAMP_DEFAULT && B <= rG.TIMESTAMP_EPOCH_SECONDS;
    }
    isStringSchema() {
      return this.getSchema() === rG.STRING;
    }
    isBooleanSchema() {
      return this.getSchema() === rG.BOOLEAN;
    }
    isNumericSchema() {
      return this.getSchema() === rG.NUMERIC;
    }
    isBigIntegerSchema() {
      return this.getSchema() === rG.BIG_INTEGER;
    }
    isBigDecimalSchema() {
      return this.getSchema() === rG.BIG_DECIMAL;
    }
    isStreaming() {
      if (this.getMergedTraits().streaming) {
        return true;
      }
      return this.getSchema() === rG.STREAMING_BLOB;
    }
    getMergedTraits() {
      if (this.normalizedTraits) {
        return this.normalizedTraits;
      }
      this.normalizedTraits = {
        ...this.getOwnTraits(),
        ...this.getMemberTraits()
      };
      return this.normalizedTraits;
    }
    getMemberTraits() {
      return A.translateTraits(this.memberTraits);
    }
    getOwnTraits() {
      return A.translateTraits(this.traits);
    }
    getKeySchema() {
      if (this.isDocumentSchema()) {
        return A.memberFrom([rG.DOCUMENT, 0], "key");
      }
      if (!this.isMapSchema()) {
        throw new Error(`@smithy/core/schema - cannot get key schema for non-map schema: ${this.getName(true)}`);
      }
      let B = this.getSchema();
      if (typeof B === "number") {
        return A.memberFrom([B & 63, 0], "key");
      }
      return A.memberFrom([B.keySchema, 0], "key");
    }
    getValueSchema() {
      let B = this.getSchema();
      if (typeof B === "number") {
        if (this.isMapSchema()) {
          return A.memberFrom([B & 63, 0], "value");
        } else if (this.isListSchema()) {
          return A.memberFrom([B & 63, 0], "member");
        }
      }
      if (B && typeof B === "object") {
        if (this.isStructSchema()) {
          throw new Error(`cannot call getValueSchema() with StructureSchema ${this.getName(true)}`);
        }
        let Q = B;
        if ("valueSchema" in Q) {
          if (this.isMapSchema()) {
            return A.memberFrom([Q.valueSchema, 0], "value");
          } else if (this.isListSchema()) {
            return A.memberFrom([Q.valueSchema, 0], "member");
          }
        }
      }
      if (this.isDocumentSchema()) {
        return A.memberFrom([rG.DOCUMENT, 0], "value");
      }
      throw new Error(`@smithy/core/schema - the schema ${this.getName(true)} does not have a value member.`);
    }
    getMemberSchema(B) {
      if (this.isStructSchema()) {
        let Q = this.getSchema();
        if (!(B in Q.members)) {
          throw new Error(`@smithy/core/schema - the schema ${this.getName(true)} does not have a member with name=${B}.`);
        }
        return A.memberFrom(Q.members[B], B);
      }
      if (this.isDocumentSchema()) {
        return A.memberFrom([rG.DOCUMENT, 0], B);
      }
      throw new Error(`@smithy/core/schema - the schema ${this.getName(true)} does not have members.`);
    }
    getMemberSchemas() {
      let {
        schema: B
      } = this;
      let Q = B;
      if (!Q || typeof Q !== "object") {
        return {};
      }
      if ("members" in Q) {
        let Z = {};
        for (let G of Q.memberNames) {
          Z[G] = this.getMemberSchema(G);
        }
        return Z;
      }
      return {};
    }
    *structIterator() {
      if (this.isUnitSchema()) {
        return;
      }
      if (!this.isStructSchema()) {
        throw new Error("@smithy/core/schema - cannot acquire structIterator on non-struct schema.");
      }
      let B = this.getSchema();
      for (let Q = 0; Q < B.memberNames.length; ++Q) {
        yield [B.memberNames[Q], A.memberFrom([B.memberList[Q], 0], B.memberNames[Q])];
      }
    }
    getSchemaName() {
      let B = this.getSchema();
      if (typeof B === "number") {
        let Q = B & 63;
        let Z = B & 192;
        let G = Object.entries(rG).find(([, Y]) => {
          return Y === Q;
        })?.[0] ?? "Unknown";
        switch (Z) {
          case rG.MAP_MODIFIER:
            return `${G}Map`;
          case rG.LIST_MODIFIER:
            return `${G}List`;
          case 0:
            return G;
        }
      }
      return "Unknown";
    }
  };
}