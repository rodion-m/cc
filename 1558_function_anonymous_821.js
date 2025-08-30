(JV8, fCA) => {
  var {
    defineProperty: Rt1,
    getOwnPropertyDescriptor: Wz9,
    getOwnPropertyNames: Jz9
  } = Object;
  var Xz9 = Object.prototype.hasOwnProperty;
  var Fz9 = (A, B) => {
    for (var Q in B) {
      Rt1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Vz9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Jz9(B)) {
        if (!Xz9.call(A, G) && G !== Q) {
          Rt1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Wz9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Kz9 = A => Vz9(Rt1({}, "__esModule", {
    value: true
  }), A);
  var yCA = {};
  Fz9(yCA, {
    FromStringShapeDeserializer: () => vCA,
    HttpBindingProtocol: () => Dz9,
    HttpInterceptingShapeDeserializer: () => Nz9,
    HttpInterceptingShapeSerializer: () => Mz9,
    RequestBuilder: () => xCA,
    RpcProtocol: () => Uz9,
    ToStringShapeSerializer: () => bCA,
    collectBody: () => Wn,
    determineTimestampFormat: () => Tt1,
    extendedEncodeURIComponent: () => O91,
    requestBuilder: () => $z9,
    resolvedPath: () => _CA
  });
  fCA.exports = Kz9(yCA);
  var Lt1 = py();
  var Wn = async (A = new Uint8Array(), B) => {
    if (A instanceof Uint8Array) {
      return Lt1.Uint8ArrayBlobAdapter.mutate(A);
    }
    if (!A) {
      return Lt1.Uint8ArrayBlobAdapter.mutate(new Uint8Array());
    }
    let Q = B.streamCollector(A);
    return Lt1.Uint8ArrayBlobAdapter.mutate(await Q);
  };
  function O91(A) {
    return encodeURIComponent(A).replace(/[!'()*]/g, function (B) {
      return "%" + B.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  var L91 = b9();
  var Hz9 = Mh();
  var rD1 = b9();
  var RCA = F6();
  var TCA = Mh();
  var zz9 = py();
  var kCA = class {
    constructor(A) {
      this.options = A;
    }
    getRequestType() {
      return TCA.HttpRequest;
    }
    getResponseType() {
      return TCA.HttpResponse;
    }
    setSerdeContext(A) {
      this.serdeContext = A;
      this.serializer.setSerdeContext(A);
      this.deserializer.setSerdeContext(A);
      if (this.getPayloadCodec()) {
        this.getPayloadCodec().setSerdeContext(A);
      }
    }
    updateServiceEndpoint(A, B) {
      if ("url" in B) {
        A.protocol = B.url.protocol;
        A.hostname = B.url.hostname;
        A.port = B.url.port ? Number(B.url.port) : undefined;
        A.path = B.url.pathname;
        A.fragment = B.url.hash || undefined;
        A.username = B.url.username || undefined;
        A.password = B.url.password || undefined;
        for (let [Q, Z] of B.url.searchParams.entries()) {
          if (!A.query) {
            A.query = {};
          }
          A.query[Q] = Z;
        }
        return A;
      } else {
        A.protocol = B.protocol;
        A.hostname = B.hostname;
        A.port = B.port ? Number(B.port) : undefined;
        A.path = B.path;
        A.query = {
          ...B.query
        };
        return A;
      }
    }
    setHostPrefix(A, B, Q) {
      let Z = rD1.NormalizedSchema.of(B);
      let G = rD1.NormalizedSchema.of(B.input);
      if (Z.getMergedTraits().endpoint) {
        let Y = Z.getMergedTraits().endpoint?.[0];
        if (typeof Y === "string") {
          let I = [...G.structIterator()].filter(([, W]) => W.getMergedTraits().hostLabel);
          for (let [W] of I) {
            let J = Q[W];
            if (typeof J !== "string") {
              throw new Error(`@smithy/core/schema - ${W} in input must be a string as hostLabel.`);
            }
            Y = Y.replace(`{${W}}`, J);
          }
          A.hostname = Y + A.hostname;
        }
      }
    }
    deserializeMetadata(A) {
      return {
        httpStatusCode: A.statusCode,
        requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
        extendedRequestId: A.headers["x-amz-id-2"],
        cfId: A.headers["x-amz-cf-id"]
      };
    }
    async deserializeHttpMessage(A, B, Q, Z, G) {
      let Y;
      if (Z instanceof Set) {
        Y = G;
      } else {
        Y = Z;
      }
      let I = this.deserializer;
      let W = rD1.NormalizedSchema.of(A);
      let J = [];
      for (let [X, F] of W.structIterator()) {
        let V = F.getMemberTraits();
        if (V.httpPayload) {
          if (F.isStreaming()) {
            if (F.isStructSchema()) {
              let z = this.serdeContext;
              if (!z.eventStreamMarshaller) {
                throw new Error("@smithy/core - HttpProtocol: eventStreamMarshaller missing in serdeContext.");
              }
              let D = F.getMemberSchemas();
              Y[X] = z.eventStreamMarshaller.deserialize(Q.body, async C => {
                let w = Object.keys(C).find(L => {
                  return L !== "__type";
                }) ?? "";
                if (w in D) {
                  let L = D[w];
                  return {
                    [w]: await I.read(L, C[w].body)
                  };
                } else {
                  return {
                    $unknown: C
                  };
                }
              });
            } else {
              Y[X] = zz9.sdkStreamMixin(Q.body);
            }
          } else if (Q.body) {
            let H = await Wn(Q.body, B);
            if (H.byteLength > 0) {
              Y[X] = await I.read(F, H);
            }
          }
        } else if (V.httpHeader) {
          let K = String(V.httpHeader).toLowerCase();
          let H = Q.headers[K];
          if (H != null) {
            if (F.isListSchema()) {
              let z = F.getValueSchema();
              let D;
              if (z.isTimestampSchema() && z.getSchema() === rD1.SCHEMA.TIMESTAMP_DEFAULT) {
                D = RCA.splitEvery(H, ",", 2);
              } else {
                D = RCA.splitHeader(H);
              }
              let C = [];
              for (let w of D) {
                C.push(await I.read([z, {
                  httpHeader: K
                }], w.trim()));
              }
              Y[X] = C;
            } else {
              Y[X] = await I.read(F, H);
            }
          }
        } else if (V.httpPrefixHeaders !== undefined) {
          Y[X] = {};
          for (let [K, H] of Object.entries(Q.headers)) {
            if (K.startsWith(V.httpPrefixHeaders)) {
              Y[X][K.slice(V.httpPrefixHeaders.length)] = await I.read([F.getValueSchema(), {
                httpHeader: K
              }], H);
            }
          }
        } else if (V.httpResponseCode) {
          Y[X] = Q.statusCode;
        } else {
          J.push(X);
        }
      }
      return J;
    }
  };
  var Dz9 = class extends kCA {
    async serializeRequest(A, B, Q) {
      let Z = this.serializer;
      let G = {};
      let Y = {};
      let I = await Q.endpoint();
      let W = L91.NormalizedSchema.of(A?.input);
      let J = W.getSchema();
      let X = false;
      let F;
      let V = new Hz9.HttpRequest({
        protocol: "",
        hostname: "",
        port: undefined,
        path: "",
        fragment: undefined,
        query: G,
        headers: Y,
        body: undefined
      });
      if (I) {
        this.updateServiceEndpoint(V, I);
        this.setHostPrefix(V, A, B);
        let H = L91.NormalizedSchema.translateTraits(A.traits);
        if (H.http) {
          V.method = H.http[0];
          let [z, D] = H.http[1].split("?");
          if (V.path == "/") {
            V.path = z;
          } else {
            V.path += z;
          }
          let C = new URLSearchParams(D ?? "");
          Object.assign(G, Object.fromEntries(C));
        }
      }
      let K = {
        ...B
      };
      for (let H of Object.keys(K)) {
        let z = W.getMemberSchema(H);
        if (z === undefined) {
          continue;
        }
        let D = z.getMergedTraits();
        let C = K[H];
        if (D.httpPayload) {
          if (z.isStreaming()) {
            if (z.isStructSchema()) {
              throw new Error("serialization of event streams is not yet implemented");
            } else {
              F = C;
            }
          } else {
            Z.write(z, C);
            F = Z.flush();
          }
        } else if (D.httpLabel) {
          Z.write(z, C);
          let w = Z.flush();
          if (V.path.includes(`{${H}+}`)) {
            V.path = V.path.replace(`{${H}+}`, w.split("/").map(O91).join("/"));
          } else if (V.path.includes(`{${H}}`)) {
            V.path = V.path.replace(`{${H}}`, O91(w));
          }
          delete K[H];
        } else if (D.httpHeader) {
          Z.write(z, C);
          Y[D.httpHeader.toLowerCase()] = String(Z.flush());
          delete K[H];
        } else if (typeof D.httpPrefixHeaders === "string") {
          for (let [w, L] of Object.entries(C)) {
            let N = D.httpPrefixHeaders + w;
            Z.write([z.getValueSchema(), {
              httpHeader: N
            }], L);
            Y[N.toLowerCase()] = Z.flush();
          }
          delete K[H];
        } else if (D.httpQuery || D.httpQueryParams) {
          this.serializeQuery(z, C, G);
          delete K[H];
        } else {
          X = true;
        }
      }
      if (X && B) {
        Z.write(J, K);
        F = Z.flush();
      }
      V.headers = Y;
      V.query = G;
      V.body = F;
      return V;
    }
    serializeQuery(A, B, Q) {
      let Z = this.serializer;
      let G = A.getMergedTraits();
      if (G.httpQueryParams) {
        for (let [Y, I] of Object.entries(B)) {
          if (!(Y in Q)) {
            this.serializeQuery(L91.NormalizedSchema.of([A.getValueSchema(), {
              ...G,
              httpQuery: Y,
              httpQueryParams: undefined
            }]), I, Q);
          }
        }
        return;
      }
      if (A.isListSchema()) {
        let Y = !!A.getMergedTraits().sparse;
        let I = [];
        for (let W of B) {
          Z.write([A.getValueSchema(), G], W);
          let J = Z.flush();
          if (Y || J !== undefined) {
            I.push(J);
          }
        }
        Q[G.httpQuery] = I;
      } else {
        Z.write([A, G], B);
        Q[G.httpQuery] = Z.flush();
      }
    }
    async deserializeResponse(A, B, Q) {
      let Z = this.deserializer;
      let G = L91.NormalizedSchema.of(A.output);
      let Y = {};
      if (Q.statusCode >= 300) {
        let J = await Wn(Q.body, B);
        if (J.byteLength > 0) {
          Object.assign(Y, await Z.read(L91.SCHEMA.DOCUMENT, J));
        }
        await this.handleError(A, B, Q, Y, this.deserializeMetadata(Q));
        throw new Error("@smithy/core/protocols - HTTP Protocol error handler failed to throw.");
      }
      for (let J in Q.headers) {
        let X = Q.headers[J];
        delete Q.headers[J];
        Q.headers[J.toLowerCase()] = X;
      }
      let I = await this.deserializeHttpMessage(G, B, Q, Y);
      if (I.length) {
        let J = await Wn(Q.body, B);
        if (J.byteLength > 0) {
          let X = await Z.read(G, J);
          for (let F of I) {
            Y[F] = X[F];
          }
        }
      }
      return {
        $metadata: this.deserializeMetadata(Q),
        ...Y
      };
    }
  };
  var Mt1 = b9();
  var Cz9 = Mh();
  var Uz9 = class extends kCA {
    async serializeRequest(A, B, Q) {
      let Z = this.serializer;
      let G = {};
      let Y = {};
      let I = await Q.endpoint();
      let J = Mt1.NormalizedSchema.of(A?.input).getSchema();
      let X;
      let F = new Cz9.HttpRequest({
        protocol: "",
        hostname: "",
        port: undefined,
        path: "/",
        fragment: undefined,
        query: G,
        headers: Y,
        body: undefined
      });
      if (I) {
        this.updateServiceEndpoint(F, I);
        this.setHostPrefix(F, A, B);
      }
      let V = {
        ...B
      };
      if (B) {
        Z.write(J, V);
        X = Z.flush();
      }
      F.headers = Y;
      F.query = G;
      F.body = X;
      F.method = "POST";
      return F;
    }
    async deserializeResponse(A, B, Q) {
      let Z = this.deserializer;
      let G = Mt1.NormalizedSchema.of(A.output);
      let Y = {};
      if (Q.statusCode >= 300) {
        let J = await Wn(Q.body, B);
        if (J.byteLength > 0) {
          Object.assign(Y, await Z.read(Mt1.SCHEMA.DOCUMENT, J));
        }
        await this.handleError(A, B, Q, Y, this.deserializeMetadata(Q));
        throw new Error("@smithy/core/protocols - RPC Protocol error handler failed to throw.");
      }
      for (let J in Q.headers) {
        let X = Q.headers[J];
        delete Q.headers[J];
        Q.headers[J.toLowerCase()] = X;
      }
      let I = await Wn(Q.body, B);
      if (I.byteLength > 0) {
        Object.assign(Y, await Z.read(G, I));
      }
      return {
        $metadata: this.deserializeMetadata(Q),
        ...Y
      };
    }
  };
  var Ez9 = Mh();
  var _CA = (A, B, Q, Z, G, Y) => {
    if (B != null && B[Q] !== undefined) {
      let I = Z();
      if (I.length <= 0) {
        throw new Error("Empty value provided for input HTTP label: " + Q + ".");
      }
      A = A.replace(G, Y ? I.split("/").map(W => O91(W)).join("/") : O91(I));
    } else {
      throw new Error("No value provided for input HTTP label: " + Q + ".");
    }
    return A;
  };
  function $z9(A, B) {
    return new xCA(A, B);
  }
  var xCA = class {
    constructor(A, B) {
      this.input = A;
      this.context = B;
      this.query = {};
      this.method = "";
      this.headers = {};
      this.path = "";
      this.body = null;
      this.hostname = "";
      this.resolvePathStack = [];
    }
    async build() {
      let {
        hostname: A,
        protocol: B = "https",
        port: Q,
        path: Z
      } = await this.context.endpoint();
      this.path = Z;
      for (let G of this.resolvePathStack) {
        G(this.path);
      }
      return new Ez9.HttpRequest({
        protocol: B,
        hostname: this.hostname || A,
        port: Q,
        method: this.method,
        path: this.path,
        query: this.query,
        body: this.body,
        headers: this.headers
      });
    }
    hn(A) {
      this.hostname = A;
      return this;
    }
    bp(A) {
      this.resolvePathStack.push(B => {
        this.path = `${B?.endsWith("/") ? B.slice(0, -1) : B || ""}${A}`;
      });
      return this;
    }
    p(A, B, Q, Z) {
      this.resolvePathStack.push(G => {
        this.path = _CA(G, this.input, A, B, Q, Z);
      });
      return this;
    }
    h(A) {
      this.headers = A;
      return this;
    }
    q(A) {
      this.query = A;
      return this;
    }
    b(A) {
      this.body = A;
      return this;
    }
    m(A) {
      this.method = A;
      return this;
    }
  };
  var oD1 = b9();
  var In = F6();
  var PCA = Nt1();
  var wz9 = mB();
  var M91 = b9();
  function Tt1(A, B) {
    if (B.timestampFormat.useTrait) {
      if (A.isTimestampSchema() && (A.getSchema() === M91.SCHEMA.TIMESTAMP_DATE_TIME || A.getSchema() === M91.SCHEMA.TIMESTAMP_HTTP_DATE || A.getSchema() === M91.SCHEMA.TIMESTAMP_EPOCH_SECONDS)) {
        return A.getSchema();
      }
    }
    let {
      httpLabel: Q,
      httpPrefixHeaders: Z,
      httpHeader: G,
      httpQuery: Y
    } = A.getMergedTraits();
    return (B.httpBindings ? typeof Z === "string" || Boolean(G) ? M91.SCHEMA.TIMESTAMP_HTTP_DATE : Boolean(Y) || Boolean(Q) ? M91.SCHEMA.TIMESTAMP_DATE_TIME : undefined : undefined) ?? B.timestampFormat.default;
  }
  var vCA = class {
    constructor(A) {
      this.settings = A;
    }
    setSerdeContext(A) {
      this.serdeContext = A;
    }
    read(A, B) {
      let Q = oD1.NormalizedSchema.of(A);
      if (Q.isListSchema()) {
        return In.splitHeader(B).map(Z => this.read(Q.getValueSchema(), Z));
      }
      if (Q.isBlobSchema()) {
        return (this.serdeContext?.base64Decoder ?? PCA.fromBase64)(B);
      }
      if (Q.isTimestampSchema()) {
        switch (Tt1(Q, this.settings)) {
          case oD1.SCHEMA.TIMESTAMP_DATE_TIME:
            return In.parseRfc3339DateTimeWithOffset(B);
          case oD1.SCHEMA.TIMESTAMP_HTTP_DATE:
            return In.parseRfc7231DateTime(B);
          case oD1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
            return In.parseEpochTimestamp(B);
          default:
            console.warn("Missing timestamp format, parsing value with Date constructor:", B);
            return new Date(B);
        }
      }
      if (Q.isStringSchema()) {
        let Z = Q.getMergedTraits().mediaType;
        let G = B;
        if (Z) {
          if (Q.getMergedTraits().httpHeader) {
            G = this.base64ToUtf8(G);
          }
          if (Z === "application/json" || Z.endsWith("+json")) {
            G = In.LazyJsonString.from(G);
          }
          return G;
        }
      }
      switch (true) {
        case Q.isNumericSchema():
          return Number(B);
        case Q.isBigIntegerSchema():
          return BigInt(B);
        case Q.isBigDecimalSchema():
          return new In.NumericValue(B, "bigDecimal");
        case Q.isBooleanSchema():
          return String(B).toLowerCase() === "true";
      }
      return B;
    }
    base64ToUtf8(A) {
      return (this.serdeContext?.utf8Encoder ?? wz9.toUtf8)((this.serdeContext?.base64Decoder ?? PCA.fromBase64)(A));
    }
  };
  var qz9 = b9();
  var SCA = mB();
  var Nz9 = class {
    constructor(A, B) {
      this.codecDeserializer = A;
      this.stringDeserializer = new vCA(B);
    }
    setSerdeContext(A) {
      this.stringDeserializer.setSerdeContext(A);
      this.codecDeserializer.setSerdeContext(A);
      this.serdeContext = A;
    }
    read(A, B) {
      let Q = qz9.NormalizedSchema.of(A);
      let Z = Q.getMergedTraits();
      let G = this.serdeContext?.utf8Encoder ?? SCA.toUtf8;
      if (Z.httpHeader || Z.httpResponseCode) {
        return this.stringDeserializer.read(Q, G(B));
      }
      if (Z.httpPayload) {
        if (Q.isBlobSchema()) {
          let Y = this.serdeContext?.utf8Decoder ?? SCA.fromUtf8;
          if (typeof B === "string") {
            return Y(B);
          }
          return B;
        } else if (Q.isStringSchema()) {
          if ("byteLength" in B) {
            return G(B);
          }
          return B;
        }
      }
      return this.codecDeserializer.read(Q, B);
    }
  };
  var Lz9 = b9();
  var tD1 = b9();
  var Ot1 = F6();
  var jCA = Nt1();
  var bCA = class {
    constructor(A) {
      this.settings = A;
      this.stringBuffer = "";
      this.serdeContext = undefined;
    }
    setSerdeContext(A) {
      this.serdeContext = A;
    }
    write(A, B) {
      let Q = tD1.NormalizedSchema.of(A);
      switch (typeof B) {
        case "object":
          if (B === null) {
            this.stringBuffer = "null";
            return;
          }
          if (Q.isTimestampSchema()) {
            if (!(B instanceof Date)) {
              throw new Error(`@smithy/core/protocols - received non-Date value ${B} when schema expected Date in ${Q.getName(true)}`);
            }
            switch (Tt1(Q, this.settings)) {
              case tD1.SCHEMA.TIMESTAMP_DATE_TIME:
                this.stringBuffer = B.toISOString().replace(".000Z", "Z");
                break;
              case tD1.SCHEMA.TIMESTAMP_HTTP_DATE:
                this.stringBuffer = Ot1.dateToUtcString(B);
                break;
              case tD1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                this.stringBuffer = String(B.getTime() / 1000);
                break;
              default:
                console.warn("Missing timestamp format, using epoch seconds", B);
                this.stringBuffer = String(B.getTime() / 1000);
            }
            return;
          }
          if (Q.isBlobSchema() && "byteLength" in B) {
            this.stringBuffer = (this.serdeContext?.base64Encoder ?? jCA.toBase64)(B);
            return;
          }
          if (Q.isListSchema() && Array.isArray(B)) {
            let Y = "";
            for (let I of B) {
              this.write([Q.getValueSchema(), Q.getMergedTraits()], I);
              let W = this.flush();
              let J = Q.getValueSchema().isTimestampSchema() ? W : Ot1.quoteHeader(W);
              if (Y !== "") {
                Y += ", ";
              }
              Y += J;
            }
            this.stringBuffer = Y;
            return;
          }
          this.stringBuffer = JSON.stringify(B, null, 2);
          break;
        case "string":
          let Z = Q.getMergedTraits().mediaType;
          let G = B;
          if (Z) {
            if (Z === "application/json" || Z.endsWith("+json")) {
              G = Ot1.LazyJsonString.from(G);
            }
            if (Q.getMergedTraits().httpHeader) {
              this.stringBuffer = (this.serdeContext?.base64Encoder ?? jCA.toBase64)(G.toString());
              return;
            }
          }
          this.stringBuffer = B;
          break;
        default:
          this.stringBuffer = String(B);
      }
    }
    flush() {
      let A = this.stringBuffer;
      this.stringBuffer = "";
      return A;
    }
  };
  var Mz9 = class {
    constructor(A, B, Q = new bCA(B)) {
      this.codecSerializer = A;
      this.stringSerializer = Q;
    }
    setSerdeContext(A) {
      this.codecSerializer.setSerdeContext(A);
      this.stringSerializer.setSerdeContext(A);
    }
    write(A, B) {
      let Q = Lz9.NormalizedSchema.of(A);
      let Z = Q.getMergedTraits();
      if (Z.httpHeader || Z.httpLabel || Z.httpQuery) {
        this.stringSerializer.write(Q, B);
        this.buffer = this.stringSerializer.flush();
        return;
      }
      return this.codecSerializer.write(Q, B);
    }
    flush() {
      if (this.buffer !== undefined) {
        let A = this.buffer;
        this.buffer = undefined;
        return A;
      }
      return this.codecSerializer.flush();
    }
  };
}