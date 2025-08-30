(ECB, $CB) => {
  Object.defineProperty(ECB, "__esModule", {
    value: true
  });
  var mQ = U$0();
  var m0 = mQ.Reader;
  var V4 = mQ.Writer;
  var z1 = mQ.util;
  var V1 = mQ.roots.default ||= {};
  V1.opentelemetry = function () {
    var A = {};
    A.proto = function () {
      var B = {};
      B.common = function () {
        var Q = {};
        Q.v1 = function () {
          var Z = {};
          Z.AnyValue = function () {
            function G(I) {
              if (I) {
                for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                  if (I[W[J]] != null) {
                    this[W[J]] = I[W[J]];
                  }
                }
              }
            }
            G.prototype.stringValue = null;
            G.prototype.boolValue = null;
            G.prototype.intValue = null;
            G.prototype.doubleValue = null;
            G.prototype.arrayValue = null;
            G.prototype.kvlistValue = null;
            G.prototype.bytesValue = null;
            var Y;
            Object.defineProperty(G.prototype, "value", {
              get: z1.oneOfGetter(Y = ["stringValue", "boolValue", "intValue", "doubleValue", "arrayValue", "kvlistValue", "bytesValue"]),
              set: z1.oneOfSetter(Y)
            });
            G.create = function I(W) {
              return new G(W);
            };
            G.encode = function I(W, J) {
              if (!J) {
                J = V4.create();
              }
              if (W.stringValue != null && Object.hasOwnProperty.call(W, "stringValue")) {
                J.uint32(10).string(W.stringValue);
              }
              if (W.boolValue != null && Object.hasOwnProperty.call(W, "boolValue")) {
                J.uint32(16).bool(W.boolValue);
              }
              if (W.intValue != null && Object.hasOwnProperty.call(W, "intValue")) {
                J.uint32(24).int64(W.intValue);
              }
              if (W.doubleValue != null && Object.hasOwnProperty.call(W, "doubleValue")) {
                J.uint32(33).double(W.doubleValue);
              }
              if (W.arrayValue != null && Object.hasOwnProperty.call(W, "arrayValue")) {
                V1.opentelemetry.proto.common.v1.ArrayValue.encode(W.arrayValue, J.uint32(42).fork()).ldelim();
              }
              if (W.kvlistValue != null && Object.hasOwnProperty.call(W, "kvlistValue")) {
                V1.opentelemetry.proto.common.v1.KeyValueList.encode(W.kvlistValue, J.uint32(50).fork()).ldelim();
              }
              if (W.bytesValue != null && Object.hasOwnProperty.call(W, "bytesValue")) {
                J.uint32(58).bytes(W.bytesValue);
              }
              return J;
            };
            G.encodeDelimited = function I(W, J) {
              return this.encode(W, J).ldelim();
            };
            G.decode = function I(W, J) {
              if (!(W instanceof m0)) {
                W = m0.create(W);
              }
              var X = J === undefined ? W.len : W.pos + J;
              var F = new V1.opentelemetry.proto.common.v1.AnyValue();
              while (W.pos < X) {
                var V = W.uint32();
                switch (V >>> 3) {
                  case 1:
                    {
                      F.stringValue = W.string();
                      break;
                    }
                  case 2:
                    {
                      F.boolValue = W.bool();
                      break;
                    }
                  case 3:
                    {
                      F.intValue = W.int64();
                      break;
                    }
                  case 4:
                    {
                      F.doubleValue = W.double();
                      break;
                    }
                  case 5:
                    {
                      F.arrayValue = V1.opentelemetry.proto.common.v1.ArrayValue.decode(W, W.uint32());
                      break;
                    }
                  case 6:
                    {
                      F.kvlistValue = V1.opentelemetry.proto.common.v1.KeyValueList.decode(W, W.uint32());
                      break;
                    }
                  case 7:
                    {
                      F.bytesValue = W.bytes();
                      break;
                    }
                  default:
                    W.skipType(V & 7);
                    break;
                }
              }
              return F;
            };
            G.decodeDelimited = function I(W) {
              if (!(W instanceof m0)) {
                W = new m0(W);
              }
              return this.decode(W, W.uint32());
            };
            G.verify = function I(W) {
              if (typeof W !== "object" || W === null) {
                return "object expected";
              }
              var J = {};
              if (W.stringValue != null && W.hasOwnProperty("stringValue")) {
                J.value = 1;
                if (!z1.isString(W.stringValue)) {
                  return "stringValue: string expected";
                }
              }
              if (W.boolValue != null && W.hasOwnProperty("boolValue")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                if (typeof W.boolValue !== "boolean") {
                  return "boolValue: boolean expected";
                }
              }
              if (W.intValue != null && W.hasOwnProperty("intValue")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                if (!z1.isInteger(W.intValue) && (!W.intValue || !z1.isInteger(W.intValue.low) || !z1.isInteger(W.intValue.high))) {
                  return "intValue: integer|Long expected";
                }
              }
              if (W.doubleValue != null && W.hasOwnProperty("doubleValue")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                if (typeof W.doubleValue !== "number") {
                  return "doubleValue: number expected";
                }
              }
              if (W.arrayValue != null && W.hasOwnProperty("arrayValue")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                {
                  var X = V1.opentelemetry.proto.common.v1.ArrayValue.verify(W.arrayValue);
                  if (X) {
                    return "arrayValue." + X;
                  }
                }
              }
              if (W.kvlistValue != null && W.hasOwnProperty("kvlistValue")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                {
                  var X = V1.opentelemetry.proto.common.v1.KeyValueList.verify(W.kvlistValue);
                  if (X) {
                    return "kvlistValue." + X;
                  }
                }
              }
              if (W.bytesValue != null && W.hasOwnProperty("bytesValue")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                if ((!W.bytesValue || typeof W.bytesValue.length !== "number") && !z1.isString(W.bytesValue)) {
                  return "bytesValue: buffer expected";
                }
              }
              return null;
            };
            G.fromObject = function I(W) {
              if (W instanceof V1.opentelemetry.proto.common.v1.AnyValue) {
                return W;
              }
              var J = new V1.opentelemetry.proto.common.v1.AnyValue();
              if (W.stringValue != null) {
                J.stringValue = String(W.stringValue);
              }
              if (W.boolValue != null) {
                J.boolValue = Boolean(W.boolValue);
              }
              if (W.intValue != null) {
                if (z1.Long) {
                  (J.intValue = z1.Long.fromValue(W.intValue)).unsigned = false;
                } else if (typeof W.intValue === "string") {
                  J.intValue = parseInt(W.intValue, 10);
                } else if (typeof W.intValue === "number") {
                  J.intValue = W.intValue;
                } else if (typeof W.intValue === "object") {
                  J.intValue = new z1.LongBits(W.intValue.low >>> 0, W.intValue.high >>> 0).toNumber();
                }
              }
              if (W.doubleValue != null) {
                J.doubleValue = Number(W.doubleValue);
              }
              if (W.arrayValue != null) {
                if (typeof W.arrayValue !== "object") {
                  throw TypeError(".opentelemetry.proto.common.v1.AnyValue.arrayValue: object expected");
                }
                J.arrayValue = V1.opentelemetry.proto.common.v1.ArrayValue.fromObject(W.arrayValue);
              }
              if (W.kvlistValue != null) {
                if (typeof W.kvlistValue !== "object") {
                  throw TypeError(".opentelemetry.proto.common.v1.AnyValue.kvlistValue: object expected");
                }
                J.kvlistValue = V1.opentelemetry.proto.common.v1.KeyValueList.fromObject(W.kvlistValue);
              }
              if (W.bytesValue != null) {
                if (typeof W.bytesValue === "string") {
                  z1.base64.decode(W.bytesValue, J.bytesValue = z1.newBuffer(z1.base64.length(W.bytesValue)), 0);
                } else if (W.bytesValue.length >= 0) {
                  J.bytesValue = W.bytesValue;
                }
              }
              return J;
            };
            G.toObject = function I(W, J) {
              if (!J) {
                J = {};
              }
              var X = {};
              if (W.stringValue != null && W.hasOwnProperty("stringValue")) {
                X.stringValue = W.stringValue;
                if (J.oneofs) {
                  X.value = "stringValue";
                }
              }
              if (W.boolValue != null && W.hasOwnProperty("boolValue")) {
                X.boolValue = W.boolValue;
                if (J.oneofs) {
                  X.value = "boolValue";
                }
              }
              if (W.intValue != null && W.hasOwnProperty("intValue")) {
                if (typeof W.intValue === "number") {
                  X.intValue = J.longs === String ? String(W.intValue) : W.intValue;
                } else {
                  X.intValue = J.longs === String ? z1.Long.prototype.toString.call(W.intValue) : J.longs === Number ? new z1.LongBits(W.intValue.low >>> 0, W.intValue.high >>> 0).toNumber() : W.intValue;
                }
                if (J.oneofs) {
                  X.value = "intValue";
                }
              }
              if (W.doubleValue != null && W.hasOwnProperty("doubleValue")) {
                X.doubleValue = J.json && !isFinite(W.doubleValue) ? String(W.doubleValue) : W.doubleValue;
                if (J.oneofs) {
                  X.value = "doubleValue";
                }
              }
              if (W.arrayValue != null && W.hasOwnProperty("arrayValue")) {
                X.arrayValue = V1.opentelemetry.proto.common.v1.ArrayValue.toObject(W.arrayValue, J);
                if (J.oneofs) {
                  X.value = "arrayValue";
                }
              }
              if (W.kvlistValue != null && W.hasOwnProperty("kvlistValue")) {
                X.kvlistValue = V1.opentelemetry.proto.common.v1.KeyValueList.toObject(W.kvlistValue, J);
                if (J.oneofs) {
                  X.value = "kvlistValue";
                }
              }
              if (W.bytesValue != null && W.hasOwnProperty("bytesValue")) {
                X.bytesValue = J.bytes === String ? z1.base64.encode(W.bytesValue, 0, W.bytesValue.length) : J.bytes === Array ? Array.prototype.slice.call(W.bytesValue) : W.bytesValue;
                if (J.oneofs) {
                  X.value = "bytesValue";
                }
              }
              return X;
            };
            G.prototype.toJSON = function I() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function I(W = "type.googleapis.com") {
              return W + "/opentelemetry.proto.common.v1.AnyValue";
            };
            return G;
          }();
          Z.ArrayValue = function () {
            function G(Y) {
              this.values = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.values = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.values != null && I.values.length) {
                for (var J = 0; J < I.values.length; ++J) {
                  V1.opentelemetry.proto.common.v1.AnyValue.encode(I.values[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.common.v1.ArrayValue();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.values || !X.values.length) {
                        X.values = [];
                      }
                      X.values.push(V1.opentelemetry.proto.common.v1.AnyValue.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.values != null && I.hasOwnProperty("values")) {
                if (!Array.isArray(I.values)) {
                  return "values: array expected";
                }
                for (var W = 0; W < I.values.length; ++W) {
                  var J = V1.opentelemetry.proto.common.v1.AnyValue.verify(I.values[W]);
                  if (J) {
                    return "values." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.common.v1.ArrayValue) {
                return I;
              }
              var W = new V1.opentelemetry.proto.common.v1.ArrayValue();
              if (I.values) {
                if (!Array.isArray(I.values)) {
                  throw TypeError(".opentelemetry.proto.common.v1.ArrayValue.values: array expected");
                }
                W.values = [];
                for (var J = 0; J < I.values.length; ++J) {
                  if (typeof I.values[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.common.v1.ArrayValue.values: object expected");
                  }
                  W.values[J] = V1.opentelemetry.proto.common.v1.AnyValue.fromObject(I.values[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.values = [];
              }
              if (I.values && I.values.length) {
                J.values = [];
                for (var X = 0; X < I.values.length; ++X) {
                  J.values[X] = V1.opentelemetry.proto.common.v1.AnyValue.toObject(I.values[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.common.v1.ArrayValue";
            };
            return G;
          }();
          Z.KeyValueList = function () {
            function G(Y) {
              this.values = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.values = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.values != null && I.values.length) {
                for (var J = 0; J < I.values.length; ++J) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(I.values[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.common.v1.KeyValueList();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.values || !X.values.length) {
                        X.values = [];
                      }
                      X.values.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.values != null && I.hasOwnProperty("values")) {
                if (!Array.isArray(I.values)) {
                  return "values: array expected";
                }
                for (var W = 0; W < I.values.length; ++W) {
                  var J = V1.opentelemetry.proto.common.v1.KeyValue.verify(I.values[W]);
                  if (J) {
                    return "values." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.common.v1.KeyValueList) {
                return I;
              }
              var W = new V1.opentelemetry.proto.common.v1.KeyValueList();
              if (I.values) {
                if (!Array.isArray(I.values)) {
                  throw TypeError(".opentelemetry.proto.common.v1.KeyValueList.values: array expected");
                }
                W.values = [];
                for (var J = 0; J < I.values.length; ++J) {
                  if (typeof I.values[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.common.v1.KeyValueList.values: object expected");
                  }
                  W.values[J] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(I.values[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.values = [];
              }
              if (I.values && I.values.length) {
                J.values = [];
                for (var X = 0; X < I.values.length; ++X) {
                  J.values[X] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(I.values[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.common.v1.KeyValueList";
            };
            return G;
          }();
          Z.KeyValue = function () {
            function G(Y) {
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.key = null;
            G.prototype.value = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.key != null && Object.hasOwnProperty.call(I, "key")) {
                W.uint32(10).string(I.key);
              }
              if (I.value != null && Object.hasOwnProperty.call(I, "value")) {
                V1.opentelemetry.proto.common.v1.AnyValue.encode(I.value, W.uint32(18).fork()).ldelim();
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.common.v1.KeyValue();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.key = I.string();
                      break;
                    }
                  case 2:
                    {
                      X.value = V1.opentelemetry.proto.common.v1.AnyValue.decode(I, I.uint32());
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.key != null && I.hasOwnProperty("key")) {
                if (!z1.isString(I.key)) {
                  return "key: string expected";
                }
              }
              if (I.value != null && I.hasOwnProperty("value")) {
                var W = V1.opentelemetry.proto.common.v1.AnyValue.verify(I.value);
                if (W) {
                  return "value." + W;
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.common.v1.KeyValue) {
                return I;
              }
              var W = new V1.opentelemetry.proto.common.v1.KeyValue();
              if (I.key != null) {
                W.key = String(I.key);
              }
              if (I.value != null) {
                if (typeof I.value !== "object") {
                  throw TypeError(".opentelemetry.proto.common.v1.KeyValue.value: object expected");
                }
                W.value = V1.opentelemetry.proto.common.v1.AnyValue.fromObject(I.value);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.defaults) {
                J.key = "";
                J.value = null;
              }
              if (I.key != null && I.hasOwnProperty("key")) {
                J.key = I.key;
              }
              if (I.value != null && I.hasOwnProperty("value")) {
                J.value = V1.opentelemetry.proto.common.v1.AnyValue.toObject(I.value, W);
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.common.v1.KeyValue";
            };
            return G;
          }();
          Z.InstrumentationScope = function () {
            function G(Y) {
              this.attributes = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.name = null;
            G.prototype.version = null;
            G.prototype.attributes = z1.emptyArray;
            G.prototype.droppedAttributesCount = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.name != null && Object.hasOwnProperty.call(I, "name")) {
                W.uint32(10).string(I.name);
              }
              if (I.version != null && Object.hasOwnProperty.call(I, "version")) {
                W.uint32(18).string(I.version);
              }
              if (I.attributes != null && I.attributes.length) {
                for (var J = 0; J < I.attributes.length; ++J) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(I.attributes[J], W.uint32(26).fork()).ldelim();
                }
              }
              if (I.droppedAttributesCount != null && Object.hasOwnProperty.call(I, "droppedAttributesCount")) {
                W.uint32(32).uint32(I.droppedAttributesCount);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.common.v1.InstrumentationScope();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.name = I.string();
                      break;
                    }
                  case 2:
                    {
                      X.version = I.string();
                      break;
                    }
                  case 3:
                    {
                      if (!X.attributes || !X.attributes.length) {
                        X.attributes = [];
                      }
                      X.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(I, I.uint32()));
                      break;
                    }
                  case 4:
                    {
                      X.droppedAttributesCount = I.uint32();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.name != null && I.hasOwnProperty("name")) {
                if (!z1.isString(I.name)) {
                  return "name: string expected";
                }
              }
              if (I.version != null && I.hasOwnProperty("version")) {
                if (!z1.isString(I.version)) {
                  return "version: string expected";
                }
              }
              if (I.attributes != null && I.hasOwnProperty("attributes")) {
                if (!Array.isArray(I.attributes)) {
                  return "attributes: array expected";
                }
                for (var W = 0; W < I.attributes.length; ++W) {
                  var J = V1.opentelemetry.proto.common.v1.KeyValue.verify(I.attributes[W]);
                  if (J) {
                    return "attributes." + J;
                  }
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                if (!z1.isInteger(I.droppedAttributesCount)) {
                  return "droppedAttributesCount: integer expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.common.v1.InstrumentationScope) {
                return I;
              }
              var W = new V1.opentelemetry.proto.common.v1.InstrumentationScope();
              if (I.name != null) {
                W.name = String(I.name);
              }
              if (I.version != null) {
                W.version = String(I.version);
              }
              if (I.attributes) {
                if (!Array.isArray(I.attributes)) {
                  throw TypeError(".opentelemetry.proto.common.v1.InstrumentationScope.attributes: array expected");
                }
                W.attributes = [];
                for (var J = 0; J < I.attributes.length; ++J) {
                  if (typeof I.attributes[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.common.v1.InstrumentationScope.attributes: object expected");
                  }
                  W.attributes[J] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(I.attributes[J]);
                }
              }
              if (I.droppedAttributesCount != null) {
                W.droppedAttributesCount = I.droppedAttributesCount >>> 0;
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.attributes = [];
              }
              if (W.defaults) {
                J.name = "";
                J.version = "";
                J.droppedAttributesCount = 0;
              }
              if (I.name != null && I.hasOwnProperty("name")) {
                J.name = I.name;
              }
              if (I.version != null && I.hasOwnProperty("version")) {
                J.version = I.version;
              }
              if (I.attributes && I.attributes.length) {
                J.attributes = [];
                for (var X = 0; X < I.attributes.length; ++X) {
                  J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(I.attributes[X], W);
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                J.droppedAttributesCount = I.droppedAttributesCount;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.common.v1.InstrumentationScope";
            };
            return G;
          }();
          return Z;
        }();
        return Q;
      }();
      B.resource = function () {
        var Q = {};
        Q.v1 = function () {
          var Z = {};
          Z.Resource = function () {
            function G(Y) {
              this.attributes = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.attributes = z1.emptyArray;
            G.prototype.droppedAttributesCount = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.attributes != null && I.attributes.length) {
                for (var J = 0; J < I.attributes.length; ++J) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(I.attributes[J], W.uint32(10).fork()).ldelim();
                }
              }
              if (I.droppedAttributesCount != null && Object.hasOwnProperty.call(I, "droppedAttributesCount")) {
                W.uint32(16).uint32(I.droppedAttributesCount);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.resource.v1.Resource();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.attributes || !X.attributes.length) {
                        X.attributes = [];
                      }
                      X.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(I, I.uint32()));
                      break;
                    }
                  case 2:
                    {
                      X.droppedAttributesCount = I.uint32();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.attributes != null && I.hasOwnProperty("attributes")) {
                if (!Array.isArray(I.attributes)) {
                  return "attributes: array expected";
                }
                for (var W = 0; W < I.attributes.length; ++W) {
                  var J = V1.opentelemetry.proto.common.v1.KeyValue.verify(I.attributes[W]);
                  if (J) {
                    return "attributes." + J;
                  }
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                if (!z1.isInteger(I.droppedAttributesCount)) {
                  return "droppedAttributesCount: integer expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.resource.v1.Resource) {
                return I;
              }
              var W = new V1.opentelemetry.proto.resource.v1.Resource();
              if (I.attributes) {
                if (!Array.isArray(I.attributes)) {
                  throw TypeError(".opentelemetry.proto.resource.v1.Resource.attributes: array expected");
                }
                W.attributes = [];
                for (var J = 0; J < I.attributes.length; ++J) {
                  if (typeof I.attributes[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.resource.v1.Resource.attributes: object expected");
                  }
                  W.attributes[J] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(I.attributes[J]);
                }
              }
              if (I.droppedAttributesCount != null) {
                W.droppedAttributesCount = I.droppedAttributesCount >>> 0;
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.attributes = [];
              }
              if (W.defaults) {
                J.droppedAttributesCount = 0;
              }
              if (I.attributes && I.attributes.length) {
                J.attributes = [];
                for (var X = 0; X < I.attributes.length; ++X) {
                  J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(I.attributes[X], W);
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                J.droppedAttributesCount = I.droppedAttributesCount;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.resource.v1.Resource";
            };
            return G;
          }();
          return Z;
        }();
        return Q;
      }();
      B.trace = function () {
        var Q = {};
        Q.v1 = function () {
          var Z = {};
          Z.TracesData = function () {
            function G(Y) {
              this.resourceSpans = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.resourceSpans = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.resourceSpans != null && I.resourceSpans.length) {
                for (var J = 0; J < I.resourceSpans.length; ++J) {
                  V1.opentelemetry.proto.trace.v1.ResourceSpans.encode(I.resourceSpans[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.trace.v1.TracesData();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.resourceSpans || !X.resourceSpans.length) {
                        X.resourceSpans = [];
                      }
                      X.resourceSpans.push(V1.opentelemetry.proto.trace.v1.ResourceSpans.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.resourceSpans != null && I.hasOwnProperty("resourceSpans")) {
                if (!Array.isArray(I.resourceSpans)) {
                  return "resourceSpans: array expected";
                }
                for (var W = 0; W < I.resourceSpans.length; ++W) {
                  var J = V1.opentelemetry.proto.trace.v1.ResourceSpans.verify(I.resourceSpans[W]);
                  if (J) {
                    return "resourceSpans." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.trace.v1.TracesData) {
                return I;
              }
              var W = new V1.opentelemetry.proto.trace.v1.TracesData();
              if (I.resourceSpans) {
                if (!Array.isArray(I.resourceSpans)) {
                  throw TypeError(".opentelemetry.proto.trace.v1.TracesData.resourceSpans: array expected");
                }
                W.resourceSpans = [];
                for (var J = 0; J < I.resourceSpans.length; ++J) {
                  if (typeof I.resourceSpans[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.trace.v1.TracesData.resourceSpans: object expected");
                  }
                  W.resourceSpans[J] = V1.opentelemetry.proto.trace.v1.ResourceSpans.fromObject(I.resourceSpans[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.resourceSpans = [];
              }
              if (I.resourceSpans && I.resourceSpans.length) {
                J.resourceSpans = [];
                for (var X = 0; X < I.resourceSpans.length; ++X) {
                  J.resourceSpans[X] = V1.opentelemetry.proto.trace.v1.ResourceSpans.toObject(I.resourceSpans[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.trace.v1.TracesData";
            };
            return G;
          }();
          Z.ResourceSpans = function () {
            function G(Y) {
              this.scopeSpans = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.resource = null;
            G.prototype.scopeSpans = z1.emptyArray;
            G.prototype.schemaUrl = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.resource != null && Object.hasOwnProperty.call(I, "resource")) {
                V1.opentelemetry.proto.resource.v1.Resource.encode(I.resource, W.uint32(10).fork()).ldelim();
              }
              if (I.scopeSpans != null && I.scopeSpans.length) {
                for (var J = 0; J < I.scopeSpans.length; ++J) {
                  V1.opentelemetry.proto.trace.v1.ScopeSpans.encode(I.scopeSpans[J], W.uint32(18).fork()).ldelim();
                }
              }
              if (I.schemaUrl != null && Object.hasOwnProperty.call(I, "schemaUrl")) {
                W.uint32(26).string(I.schemaUrl);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.trace.v1.ResourceSpans();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.resource = V1.opentelemetry.proto.resource.v1.Resource.decode(I, I.uint32());
                      break;
                    }
                  case 2:
                    {
                      if (!X.scopeSpans || !X.scopeSpans.length) {
                        X.scopeSpans = [];
                      }
                      X.scopeSpans.push(V1.opentelemetry.proto.trace.v1.ScopeSpans.decode(I, I.uint32()));
                      break;
                    }
                  case 3:
                    {
                      X.schemaUrl = I.string();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.resource != null && I.hasOwnProperty("resource")) {
                var W = V1.opentelemetry.proto.resource.v1.Resource.verify(I.resource);
                if (W) {
                  return "resource." + W;
                }
              }
              if (I.scopeSpans != null && I.hasOwnProperty("scopeSpans")) {
                if (!Array.isArray(I.scopeSpans)) {
                  return "scopeSpans: array expected";
                }
                for (var J = 0; J < I.scopeSpans.length; ++J) {
                  var W = V1.opentelemetry.proto.trace.v1.ScopeSpans.verify(I.scopeSpans[J]);
                  if (W) {
                    return "scopeSpans." + W;
                  }
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                if (!z1.isString(I.schemaUrl)) {
                  return "schemaUrl: string expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.trace.v1.ResourceSpans) {
                return I;
              }
              var W = new V1.opentelemetry.proto.trace.v1.ResourceSpans();
              if (I.resource != null) {
                if (typeof I.resource !== "object") {
                  throw TypeError(".opentelemetry.proto.trace.v1.ResourceSpans.resource: object expected");
                }
                W.resource = V1.opentelemetry.proto.resource.v1.Resource.fromObject(I.resource);
              }
              if (I.scopeSpans) {
                if (!Array.isArray(I.scopeSpans)) {
                  throw TypeError(".opentelemetry.proto.trace.v1.ResourceSpans.scopeSpans: array expected");
                }
                W.scopeSpans = [];
                for (var J = 0; J < I.scopeSpans.length; ++J) {
                  if (typeof I.scopeSpans[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.trace.v1.ResourceSpans.scopeSpans: object expected");
                  }
                  W.scopeSpans[J] = V1.opentelemetry.proto.trace.v1.ScopeSpans.fromObject(I.scopeSpans[J]);
                }
              }
              if (I.schemaUrl != null) {
                W.schemaUrl = String(I.schemaUrl);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.scopeSpans = [];
              }
              if (W.defaults) {
                J.resource = null;
                J.schemaUrl = "";
              }
              if (I.resource != null && I.hasOwnProperty("resource")) {
                J.resource = V1.opentelemetry.proto.resource.v1.Resource.toObject(I.resource, W);
              }
              if (I.scopeSpans && I.scopeSpans.length) {
                J.scopeSpans = [];
                for (var X = 0; X < I.scopeSpans.length; ++X) {
                  J.scopeSpans[X] = V1.opentelemetry.proto.trace.v1.ScopeSpans.toObject(I.scopeSpans[X], W);
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                J.schemaUrl = I.schemaUrl;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.trace.v1.ResourceSpans";
            };
            return G;
          }();
          Z.ScopeSpans = function () {
            function G(Y) {
              this.spans = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.scope = null;
            G.prototype.spans = z1.emptyArray;
            G.prototype.schemaUrl = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.scope != null && Object.hasOwnProperty.call(I, "scope")) {
                V1.opentelemetry.proto.common.v1.InstrumentationScope.encode(I.scope, W.uint32(10).fork()).ldelim();
              }
              if (I.spans != null && I.spans.length) {
                for (var J = 0; J < I.spans.length; ++J) {
                  V1.opentelemetry.proto.trace.v1.Span.encode(I.spans[J], W.uint32(18).fork()).ldelim();
                }
              }
              if (I.schemaUrl != null && Object.hasOwnProperty.call(I, "schemaUrl")) {
                W.uint32(26).string(I.schemaUrl);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.trace.v1.ScopeSpans();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.decode(I, I.uint32());
                      break;
                    }
                  case 2:
                    {
                      if (!X.spans || !X.spans.length) {
                        X.spans = [];
                      }
                      X.spans.push(V1.opentelemetry.proto.trace.v1.Span.decode(I, I.uint32()));
                      break;
                    }
                  case 3:
                    {
                      X.schemaUrl = I.string();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.scope != null && I.hasOwnProperty("scope")) {
                var W = V1.opentelemetry.proto.common.v1.InstrumentationScope.verify(I.scope);
                if (W) {
                  return "scope." + W;
                }
              }
              if (I.spans != null && I.hasOwnProperty("spans")) {
                if (!Array.isArray(I.spans)) {
                  return "spans: array expected";
                }
                for (var J = 0; J < I.spans.length; ++J) {
                  var W = V1.opentelemetry.proto.trace.v1.Span.verify(I.spans[J]);
                  if (W) {
                    return "spans." + W;
                  }
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                if (!z1.isString(I.schemaUrl)) {
                  return "schemaUrl: string expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.trace.v1.ScopeSpans) {
                return I;
              }
              var W = new V1.opentelemetry.proto.trace.v1.ScopeSpans();
              if (I.scope != null) {
                if (typeof I.scope !== "object") {
                  throw TypeError(".opentelemetry.proto.trace.v1.ScopeSpans.scope: object expected");
                }
                W.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.fromObject(I.scope);
              }
              if (I.spans) {
                if (!Array.isArray(I.spans)) {
                  throw TypeError(".opentelemetry.proto.trace.v1.ScopeSpans.spans: array expected");
                }
                W.spans = [];
                for (var J = 0; J < I.spans.length; ++J) {
                  if (typeof I.spans[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.trace.v1.ScopeSpans.spans: object expected");
                  }
                  W.spans[J] = V1.opentelemetry.proto.trace.v1.Span.fromObject(I.spans[J]);
                }
              }
              if (I.schemaUrl != null) {
                W.schemaUrl = String(I.schemaUrl);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.spans = [];
              }
              if (W.defaults) {
                J.scope = null;
                J.schemaUrl = "";
              }
              if (I.scope != null && I.hasOwnProperty("scope")) {
                J.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.toObject(I.scope, W);
              }
              if (I.spans && I.spans.length) {
                J.spans = [];
                for (var X = 0; X < I.spans.length; ++X) {
                  J.spans[X] = V1.opentelemetry.proto.trace.v1.Span.toObject(I.spans[X], W);
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                J.schemaUrl = I.schemaUrl;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.trace.v1.ScopeSpans";
            };
            return G;
          }();
          Z.Span = function () {
            function G(Y) {
              this.attributes = [];
              this.events = [];
              this.links = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.traceId = null;
            G.prototype.spanId = null;
            G.prototype.traceState = null;
            G.prototype.parentSpanId = null;
            G.prototype.name = null;
            G.prototype.kind = null;
            G.prototype.startTimeUnixNano = null;
            G.prototype.endTimeUnixNano = null;
            G.prototype.attributes = z1.emptyArray;
            G.prototype.droppedAttributesCount = null;
            G.prototype.events = z1.emptyArray;
            G.prototype.droppedEventsCount = null;
            G.prototype.links = z1.emptyArray;
            G.prototype.droppedLinksCount = null;
            G.prototype.status = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.traceId != null && Object.hasOwnProperty.call(I, "traceId")) {
                W.uint32(10).bytes(I.traceId);
              }
              if (I.spanId != null && Object.hasOwnProperty.call(I, "spanId")) {
                W.uint32(18).bytes(I.spanId);
              }
              if (I.traceState != null && Object.hasOwnProperty.call(I, "traceState")) {
                W.uint32(26).string(I.traceState);
              }
              if (I.parentSpanId != null && Object.hasOwnProperty.call(I, "parentSpanId")) {
                W.uint32(34).bytes(I.parentSpanId);
              }
              if (I.name != null && Object.hasOwnProperty.call(I, "name")) {
                W.uint32(42).string(I.name);
              }
              if (I.kind != null && Object.hasOwnProperty.call(I, "kind")) {
                W.uint32(48).int32(I.kind);
              }
              if (I.startTimeUnixNano != null && Object.hasOwnProperty.call(I, "startTimeUnixNano")) {
                W.uint32(57).fixed64(I.startTimeUnixNano);
              }
              if (I.endTimeUnixNano != null && Object.hasOwnProperty.call(I, "endTimeUnixNano")) {
                W.uint32(65).fixed64(I.endTimeUnixNano);
              }
              if (I.attributes != null && I.attributes.length) {
                for (var J = 0; J < I.attributes.length; ++J) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(I.attributes[J], W.uint32(74).fork()).ldelim();
                }
              }
              if (I.droppedAttributesCount != null && Object.hasOwnProperty.call(I, "droppedAttributesCount")) {
                W.uint32(80).uint32(I.droppedAttributesCount);
              }
              if (I.events != null && I.events.length) {
                for (var J = 0; J < I.events.length; ++J) {
                  V1.opentelemetry.proto.trace.v1.Span.Event.encode(I.events[J], W.uint32(90).fork()).ldelim();
                }
              }
              if (I.droppedEventsCount != null && Object.hasOwnProperty.call(I, "droppedEventsCount")) {
                W.uint32(96).uint32(I.droppedEventsCount);
              }
              if (I.links != null && I.links.length) {
                for (var J = 0; J < I.links.length; ++J) {
                  V1.opentelemetry.proto.trace.v1.Span.Link.encode(I.links[J], W.uint32(106).fork()).ldelim();
                }
              }
              if (I.droppedLinksCount != null && Object.hasOwnProperty.call(I, "droppedLinksCount")) {
                W.uint32(112).uint32(I.droppedLinksCount);
              }
              if (I.status != null && Object.hasOwnProperty.call(I, "status")) {
                V1.opentelemetry.proto.trace.v1.Status.encode(I.status, W.uint32(122).fork()).ldelim();
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.trace.v1.Span();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.traceId = I.bytes();
                      break;
                    }
                  case 2:
                    {
                      X.spanId = I.bytes();
                      break;
                    }
                  case 3:
                    {
                      X.traceState = I.string();
                      break;
                    }
                  case 4:
                    {
                      X.parentSpanId = I.bytes();
                      break;
                    }
                  case 5:
                    {
                      X.name = I.string();
                      break;
                    }
                  case 6:
                    {
                      X.kind = I.int32();
                      break;
                    }
                  case 7:
                    {
                      X.startTimeUnixNano = I.fixed64();
                      break;
                    }
                  case 8:
                    {
                      X.endTimeUnixNano = I.fixed64();
                      break;
                    }
                  case 9:
                    {
                      if (!X.attributes || !X.attributes.length) {
                        X.attributes = [];
                      }
                      X.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(I, I.uint32()));
                      break;
                    }
                  case 10:
                    {
                      X.droppedAttributesCount = I.uint32();
                      break;
                    }
                  case 11:
                    {
                      if (!X.events || !X.events.length) {
                        X.events = [];
                      }
                      X.events.push(V1.opentelemetry.proto.trace.v1.Span.Event.decode(I, I.uint32()));
                      break;
                    }
                  case 12:
                    {
                      X.droppedEventsCount = I.uint32();
                      break;
                    }
                  case 13:
                    {
                      if (!X.links || !X.links.length) {
                        X.links = [];
                      }
                      X.links.push(V1.opentelemetry.proto.trace.v1.Span.Link.decode(I, I.uint32()));
                      break;
                    }
                  case 14:
                    {
                      X.droppedLinksCount = I.uint32();
                      break;
                    }
                  case 15:
                    {
                      X.status = V1.opentelemetry.proto.trace.v1.Status.decode(I, I.uint32());
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.traceId != null && I.hasOwnProperty("traceId")) {
                if ((!I.traceId || typeof I.traceId.length !== "number") && !z1.isString(I.traceId)) {
                  return "traceId: buffer expected";
                }
              }
              if (I.spanId != null && I.hasOwnProperty("spanId")) {
                if ((!I.spanId || typeof I.spanId.length !== "number") && !z1.isString(I.spanId)) {
                  return "spanId: buffer expected";
                }
              }
              if (I.traceState != null && I.hasOwnProperty("traceState")) {
                if (!z1.isString(I.traceState)) {
                  return "traceState: string expected";
                }
              }
              if (I.parentSpanId != null && I.hasOwnProperty("parentSpanId")) {
                if ((!I.parentSpanId || typeof I.parentSpanId.length !== "number") && !z1.isString(I.parentSpanId)) {
                  return "parentSpanId: buffer expected";
                }
              }
              if (I.name != null && I.hasOwnProperty("name")) {
                if (!z1.isString(I.name)) {
                  return "name: string expected";
                }
              }
              if (I.kind != null && I.hasOwnProperty("kind")) {
                switch (I.kind) {
                  default:
                    return "kind: enum value expected";
                  case 0:
                  case 1:
                  case 2:
                  case 3:
                  case 4:
                  case 5:
                    break;
                }
              }
              if (I.startTimeUnixNano != null && I.hasOwnProperty("startTimeUnixNano")) {
                if (!z1.isInteger(I.startTimeUnixNano) && (!I.startTimeUnixNano || !z1.isInteger(I.startTimeUnixNano.low) || !z1.isInteger(I.startTimeUnixNano.high))) {
                  return "startTimeUnixNano: integer|Long expected";
                }
              }
              if (I.endTimeUnixNano != null && I.hasOwnProperty("endTimeUnixNano")) {
                if (!z1.isInteger(I.endTimeUnixNano) && (!I.endTimeUnixNano || !z1.isInteger(I.endTimeUnixNano.low) || !z1.isInteger(I.endTimeUnixNano.high))) {
                  return "endTimeUnixNano: integer|Long expected";
                }
              }
              if (I.attributes != null && I.hasOwnProperty("attributes")) {
                if (!Array.isArray(I.attributes)) {
                  return "attributes: array expected";
                }
                for (var W = 0; W < I.attributes.length; ++W) {
                  var J = V1.opentelemetry.proto.common.v1.KeyValue.verify(I.attributes[W]);
                  if (J) {
                    return "attributes." + J;
                  }
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                if (!z1.isInteger(I.droppedAttributesCount)) {
                  return "droppedAttributesCount: integer expected";
                }
              }
              if (I.events != null && I.hasOwnProperty("events")) {
                if (!Array.isArray(I.events)) {
                  return "events: array expected";
                }
                for (var W = 0; W < I.events.length; ++W) {
                  var J = V1.opentelemetry.proto.trace.v1.Span.Event.verify(I.events[W]);
                  if (J) {
                    return "events." + J;
                  }
                }
              }
              if (I.droppedEventsCount != null && I.hasOwnProperty("droppedEventsCount")) {
                if (!z1.isInteger(I.droppedEventsCount)) {
                  return "droppedEventsCount: integer expected";
                }
              }
              if (I.links != null && I.hasOwnProperty("links")) {
                if (!Array.isArray(I.links)) {
                  return "links: array expected";
                }
                for (var W = 0; W < I.links.length; ++W) {
                  var J = V1.opentelemetry.proto.trace.v1.Span.Link.verify(I.links[W]);
                  if (J) {
                    return "links." + J;
                  }
                }
              }
              if (I.droppedLinksCount != null && I.hasOwnProperty("droppedLinksCount")) {
                if (!z1.isInteger(I.droppedLinksCount)) {
                  return "droppedLinksCount: integer expected";
                }
              }
              if (I.status != null && I.hasOwnProperty("status")) {
                var J = V1.opentelemetry.proto.trace.v1.Status.verify(I.status);
                if (J) {
                  return "status." + J;
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.trace.v1.Span) {
                return I;
              }
              var W = new V1.opentelemetry.proto.trace.v1.Span();
              if (I.traceId != null) {
                if (typeof I.traceId === "string") {
                  z1.base64.decode(I.traceId, W.traceId = z1.newBuffer(z1.base64.length(I.traceId)), 0);
                } else if (I.traceId.length >= 0) {
                  W.traceId = I.traceId;
                }
              }
              if (I.spanId != null) {
                if (typeof I.spanId === "string") {
                  z1.base64.decode(I.spanId, W.spanId = z1.newBuffer(z1.base64.length(I.spanId)), 0);
                } else if (I.spanId.length >= 0) {
                  W.spanId = I.spanId;
                }
              }
              if (I.traceState != null) {
                W.traceState = String(I.traceState);
              }
              if (I.parentSpanId != null) {
                if (typeof I.parentSpanId === "string") {
                  z1.base64.decode(I.parentSpanId, W.parentSpanId = z1.newBuffer(z1.base64.length(I.parentSpanId)), 0);
                } else if (I.parentSpanId.length >= 0) {
                  W.parentSpanId = I.parentSpanId;
                }
              }
              if (I.name != null) {
                W.name = String(I.name);
              }
              switch (I.kind) {
                default:
                  if (typeof I.kind === "number") {
                    W.kind = I.kind;
                    break;
                  }
                  break;
                case "SPAN_KIND_UNSPECIFIED":
                case 0:
                  W.kind = 0;
                  break;
                case "SPAN_KIND_INTERNAL":
                case 1:
                  W.kind = 1;
                  break;
                case "SPAN_KIND_SERVER":
                case 2:
                  W.kind = 2;
                  break;
                case "SPAN_KIND_CLIENT":
                case 3:
                  W.kind = 3;
                  break;
                case "SPAN_KIND_PRODUCER":
                case 4:
                  W.kind = 4;
                  break;
                case "SPAN_KIND_CONSUMER":
                case 5:
                  W.kind = 5;
                  break;
              }
              if (I.startTimeUnixNano != null) {
                if (z1.Long) {
                  (W.startTimeUnixNano = z1.Long.fromValue(I.startTimeUnixNano)).unsigned = false;
                } else if (typeof I.startTimeUnixNano === "string") {
                  W.startTimeUnixNano = parseInt(I.startTimeUnixNano, 10);
                } else if (typeof I.startTimeUnixNano === "number") {
                  W.startTimeUnixNano = I.startTimeUnixNano;
                } else if (typeof I.startTimeUnixNano === "object") {
                  W.startTimeUnixNano = new z1.LongBits(I.startTimeUnixNano.low >>> 0, I.startTimeUnixNano.high >>> 0).toNumber();
                }
              }
              if (I.endTimeUnixNano != null) {
                if (z1.Long) {
                  (W.endTimeUnixNano = z1.Long.fromValue(I.endTimeUnixNano)).unsigned = false;
                } else if (typeof I.endTimeUnixNano === "string") {
                  W.endTimeUnixNano = parseInt(I.endTimeUnixNano, 10);
                } else if (typeof I.endTimeUnixNano === "number") {
                  W.endTimeUnixNano = I.endTimeUnixNano;
                } else if (typeof I.endTimeUnixNano === "object") {
                  W.endTimeUnixNano = new z1.LongBits(I.endTimeUnixNano.low >>> 0, I.endTimeUnixNano.high >>> 0).toNumber();
                }
              }
              if (I.attributes) {
                if (!Array.isArray(I.attributes)) {
                  throw TypeError(".opentelemetry.proto.trace.v1.Span.attributes: array expected");
                }
                W.attributes = [];
                for (var J = 0; J < I.attributes.length; ++J) {
                  if (typeof I.attributes[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.trace.v1.Span.attributes: object expected");
                  }
                  W.attributes[J] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(I.attributes[J]);
                }
              }
              if (I.droppedAttributesCount != null) {
                W.droppedAttributesCount = I.droppedAttributesCount >>> 0;
              }
              if (I.events) {
                if (!Array.isArray(I.events)) {
                  throw TypeError(".opentelemetry.proto.trace.v1.Span.events: array expected");
                }
                W.events = [];
                for (var J = 0; J < I.events.length; ++J) {
                  if (typeof I.events[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.trace.v1.Span.events: object expected");
                  }
                  W.events[J] = V1.opentelemetry.proto.trace.v1.Span.Event.fromObject(I.events[J]);
                }
              }
              if (I.droppedEventsCount != null) {
                W.droppedEventsCount = I.droppedEventsCount >>> 0;
              }
              if (I.links) {
                if (!Array.isArray(I.links)) {
                  throw TypeError(".opentelemetry.proto.trace.v1.Span.links: array expected");
                }
                W.links = [];
                for (var J = 0; J < I.links.length; ++J) {
                  if (typeof I.links[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.trace.v1.Span.links: object expected");
                  }
                  W.links[J] = V1.opentelemetry.proto.trace.v1.Span.Link.fromObject(I.links[J]);
                }
              }
              if (I.droppedLinksCount != null) {
                W.droppedLinksCount = I.droppedLinksCount >>> 0;
              }
              if (I.status != null) {
                if (typeof I.status !== "object") {
                  throw TypeError(".opentelemetry.proto.trace.v1.Span.status: object expected");
                }
                W.status = V1.opentelemetry.proto.trace.v1.Status.fromObject(I.status);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.attributes = [];
                J.events = [];
                J.links = [];
              }
              if (W.defaults) {
                if (W.bytes === String) {
                  J.traceId = "";
                } else {
                  J.traceId = [];
                  if (W.bytes !== Array) {
                    J.traceId = z1.newBuffer(J.traceId);
                  }
                }
                if (W.bytes === String) {
                  J.spanId = "";
                } else {
                  J.spanId = [];
                  if (W.bytes !== Array) {
                    J.spanId = z1.newBuffer(J.spanId);
                  }
                }
                J.traceState = "";
                if (W.bytes === String) {
                  J.parentSpanId = "";
                } else {
                  J.parentSpanId = [];
                  if (W.bytes !== Array) {
                    J.parentSpanId = z1.newBuffer(J.parentSpanId);
                  }
                }
                J.name = "";
                J.kind = W.enums === String ? "SPAN_KIND_UNSPECIFIED" : 0;
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.startTimeUnixNano = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.startTimeUnixNano = W.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.endTimeUnixNano = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.endTimeUnixNano = W.longs === String ? "0" : 0;
                }
                J.droppedAttributesCount = 0;
                J.droppedEventsCount = 0;
                J.droppedLinksCount = 0;
                J.status = null;
              }
              if (I.traceId != null && I.hasOwnProperty("traceId")) {
                J.traceId = W.bytes === String ? z1.base64.encode(I.traceId, 0, I.traceId.length) : W.bytes === Array ? Array.prototype.slice.call(I.traceId) : I.traceId;
              }
              if (I.spanId != null && I.hasOwnProperty("spanId")) {
                J.spanId = W.bytes === String ? z1.base64.encode(I.spanId, 0, I.spanId.length) : W.bytes === Array ? Array.prototype.slice.call(I.spanId) : I.spanId;
              }
              if (I.traceState != null && I.hasOwnProperty("traceState")) {
                J.traceState = I.traceState;
              }
              if (I.parentSpanId != null && I.hasOwnProperty("parentSpanId")) {
                J.parentSpanId = W.bytes === String ? z1.base64.encode(I.parentSpanId, 0, I.parentSpanId.length) : W.bytes === Array ? Array.prototype.slice.call(I.parentSpanId) : I.parentSpanId;
              }
              if (I.name != null && I.hasOwnProperty("name")) {
                J.name = I.name;
              }
              if (I.kind != null && I.hasOwnProperty("kind")) {
                J.kind = W.enums === String ? V1.opentelemetry.proto.trace.v1.Span.SpanKind[I.kind] === undefined ? I.kind : V1.opentelemetry.proto.trace.v1.Span.SpanKind[I.kind] : I.kind;
              }
              if (I.startTimeUnixNano != null && I.hasOwnProperty("startTimeUnixNano")) {
                if (typeof I.startTimeUnixNano === "number") {
                  J.startTimeUnixNano = W.longs === String ? String(I.startTimeUnixNano) : I.startTimeUnixNano;
                } else {
                  J.startTimeUnixNano = W.longs === String ? z1.Long.prototype.toString.call(I.startTimeUnixNano) : W.longs === Number ? new z1.LongBits(I.startTimeUnixNano.low >>> 0, I.startTimeUnixNano.high >>> 0).toNumber() : I.startTimeUnixNano;
                }
              }
              if (I.endTimeUnixNano != null && I.hasOwnProperty("endTimeUnixNano")) {
                if (typeof I.endTimeUnixNano === "number") {
                  J.endTimeUnixNano = W.longs === String ? String(I.endTimeUnixNano) : I.endTimeUnixNano;
                } else {
                  J.endTimeUnixNano = W.longs === String ? z1.Long.prototype.toString.call(I.endTimeUnixNano) : W.longs === Number ? new z1.LongBits(I.endTimeUnixNano.low >>> 0, I.endTimeUnixNano.high >>> 0).toNumber() : I.endTimeUnixNano;
                }
              }
              if (I.attributes && I.attributes.length) {
                J.attributes = [];
                for (var F = 0; F < I.attributes.length; ++F) {
                  J.attributes[F] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(I.attributes[F], W);
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                J.droppedAttributesCount = I.droppedAttributesCount;
              }
              if (I.events && I.events.length) {
                J.events = [];
                for (var F = 0; F < I.events.length; ++F) {
                  J.events[F] = V1.opentelemetry.proto.trace.v1.Span.Event.toObject(I.events[F], W);
                }
              }
              if (I.droppedEventsCount != null && I.hasOwnProperty("droppedEventsCount")) {
                J.droppedEventsCount = I.droppedEventsCount;
              }
              if (I.links && I.links.length) {
                J.links = [];
                for (var F = 0; F < I.links.length; ++F) {
                  J.links[F] = V1.opentelemetry.proto.trace.v1.Span.Link.toObject(I.links[F], W);
                }
              }
              if (I.droppedLinksCount != null && I.hasOwnProperty("droppedLinksCount")) {
                J.droppedLinksCount = I.droppedLinksCount;
              }
              if (I.status != null && I.hasOwnProperty("status")) {
                J.status = V1.opentelemetry.proto.trace.v1.Status.toObject(I.status, W);
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.trace.v1.Span";
            };
            G.SpanKind = function () {
              var Y = {};
              var I = Object.create(Y);
              I[Y[0] = "SPAN_KIND_UNSPECIFIED"] = 0;
              I[Y[1] = "SPAN_KIND_INTERNAL"] = 1;
              I[Y[2] = "SPAN_KIND_SERVER"] = 2;
              I[Y[3] = "SPAN_KIND_CLIENT"] = 3;
              I[Y[4] = "SPAN_KIND_PRODUCER"] = 4;
              I[Y[5] = "SPAN_KIND_CONSUMER"] = 5;
              return I;
            }();
            G.Event = function () {
              function Y(I) {
                this.attributes = [];
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.timeUnixNano = null;
              Y.prototype.name = null;
              Y.prototype.attributes = z1.emptyArray;
              Y.prototype.droppedAttributesCount = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.timeUnixNano != null && Object.hasOwnProperty.call(W, "timeUnixNano")) {
                  J.uint32(9).fixed64(W.timeUnixNano);
                }
                if (W.name != null && Object.hasOwnProperty.call(W, "name")) {
                  J.uint32(18).string(W.name);
                }
                if (W.attributes != null && W.attributes.length) {
                  for (var X = 0; X < W.attributes.length; ++X) {
                    V1.opentelemetry.proto.common.v1.KeyValue.encode(W.attributes[X], J.uint32(26).fork()).ldelim();
                  }
                }
                if (W.droppedAttributesCount != null && Object.hasOwnProperty.call(W, "droppedAttributesCount")) {
                  J.uint32(32).uint32(W.droppedAttributesCount);
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.trace.v1.Span.Event();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.timeUnixNano = W.fixed64();
                        break;
                      }
                    case 2:
                      {
                        F.name = W.string();
                        break;
                      }
                    case 3:
                      {
                        if (!F.attributes || !F.attributes.length) {
                          F.attributes = [];
                        }
                        F.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(W, W.uint32()));
                        break;
                      }
                    case 4:
                      {
                        F.droppedAttributesCount = W.uint32();
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                  if (!z1.isInteger(W.timeUnixNano) && (!W.timeUnixNano || !z1.isInteger(W.timeUnixNano.low) || !z1.isInteger(W.timeUnixNano.high))) {
                    return "timeUnixNano: integer|Long expected";
                  }
                }
                if (W.name != null && W.hasOwnProperty("name")) {
                  if (!z1.isString(W.name)) {
                    return "name: string expected";
                  }
                }
                if (W.attributes != null && W.hasOwnProperty("attributes")) {
                  if (!Array.isArray(W.attributes)) {
                    return "attributes: array expected";
                  }
                  for (var J = 0; J < W.attributes.length; ++J) {
                    var X = V1.opentelemetry.proto.common.v1.KeyValue.verify(W.attributes[J]);
                    if (X) {
                      return "attributes." + X;
                    }
                  }
                }
                if (W.droppedAttributesCount != null && W.hasOwnProperty("droppedAttributesCount")) {
                  if (!z1.isInteger(W.droppedAttributesCount)) {
                    return "droppedAttributesCount: integer expected";
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.trace.v1.Span.Event) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.trace.v1.Span.Event();
                if (W.timeUnixNano != null) {
                  if (z1.Long) {
                    (J.timeUnixNano = z1.Long.fromValue(W.timeUnixNano)).unsigned = false;
                  } else if (typeof W.timeUnixNano === "string") {
                    J.timeUnixNano = parseInt(W.timeUnixNano, 10);
                  } else if (typeof W.timeUnixNano === "number") {
                    J.timeUnixNano = W.timeUnixNano;
                  } else if (typeof W.timeUnixNano === "object") {
                    J.timeUnixNano = new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber();
                  }
                }
                if (W.name != null) {
                  J.name = String(W.name);
                }
                if (W.attributes) {
                  if (!Array.isArray(W.attributes)) {
                    throw TypeError(".opentelemetry.proto.trace.v1.Span.Event.attributes: array expected");
                  }
                  J.attributes = [];
                  for (var X = 0; X < W.attributes.length; ++X) {
                    if (typeof W.attributes[X] !== "object") {
                      throw TypeError(".opentelemetry.proto.trace.v1.Span.Event.attributes: object expected");
                    }
                    J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(W.attributes[X]);
                  }
                }
                if (W.droppedAttributesCount != null) {
                  J.droppedAttributesCount = W.droppedAttributesCount >>> 0;
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.arrays || J.defaults) {
                  X.attributes = [];
                }
                if (J.defaults) {
                  if (z1.Long) {
                    var F = new z1.Long(0, 0, false);
                    X.timeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                  } else {
                    X.timeUnixNano = J.longs === String ? "0" : 0;
                  }
                  X.name = "";
                  X.droppedAttributesCount = 0;
                }
                if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                  if (typeof W.timeUnixNano === "number") {
                    X.timeUnixNano = J.longs === String ? String(W.timeUnixNano) : W.timeUnixNano;
                  } else {
                    X.timeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.timeUnixNano) : J.longs === Number ? new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber() : W.timeUnixNano;
                  }
                }
                if (W.name != null && W.hasOwnProperty("name")) {
                  X.name = W.name;
                }
                if (W.attributes && W.attributes.length) {
                  X.attributes = [];
                  for (var V = 0; V < W.attributes.length; ++V) {
                    X.attributes[V] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(W.attributes[V], J);
                  }
                }
                if (W.droppedAttributesCount != null && W.hasOwnProperty("droppedAttributesCount")) {
                  X.droppedAttributesCount = W.droppedAttributesCount;
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.trace.v1.Span.Event";
              };
              return Y;
            }();
            G.Link = function () {
              function Y(I) {
                this.attributes = [];
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.traceId = null;
              Y.prototype.spanId = null;
              Y.prototype.traceState = null;
              Y.prototype.attributes = z1.emptyArray;
              Y.prototype.droppedAttributesCount = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.traceId != null && Object.hasOwnProperty.call(W, "traceId")) {
                  J.uint32(10).bytes(W.traceId);
                }
                if (W.spanId != null && Object.hasOwnProperty.call(W, "spanId")) {
                  J.uint32(18).bytes(W.spanId);
                }
                if (W.traceState != null && Object.hasOwnProperty.call(W, "traceState")) {
                  J.uint32(26).string(W.traceState);
                }
                if (W.attributes != null && W.attributes.length) {
                  for (var X = 0; X < W.attributes.length; ++X) {
                    V1.opentelemetry.proto.common.v1.KeyValue.encode(W.attributes[X], J.uint32(34).fork()).ldelim();
                  }
                }
                if (W.droppedAttributesCount != null && Object.hasOwnProperty.call(W, "droppedAttributesCount")) {
                  J.uint32(40).uint32(W.droppedAttributesCount);
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.trace.v1.Span.Link();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.traceId = W.bytes();
                        break;
                      }
                    case 2:
                      {
                        F.spanId = W.bytes();
                        break;
                      }
                    case 3:
                      {
                        F.traceState = W.string();
                        break;
                      }
                    case 4:
                      {
                        if (!F.attributes || !F.attributes.length) {
                          F.attributes = [];
                        }
                        F.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(W, W.uint32()));
                        break;
                      }
                    case 5:
                      {
                        F.droppedAttributesCount = W.uint32();
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.traceId != null && W.hasOwnProperty("traceId")) {
                  if ((!W.traceId || typeof W.traceId.length !== "number") && !z1.isString(W.traceId)) {
                    return "traceId: buffer expected";
                  }
                }
                if (W.spanId != null && W.hasOwnProperty("spanId")) {
                  if ((!W.spanId || typeof W.spanId.length !== "number") && !z1.isString(W.spanId)) {
                    return "spanId: buffer expected";
                  }
                }
                if (W.traceState != null && W.hasOwnProperty("traceState")) {
                  if (!z1.isString(W.traceState)) {
                    return "traceState: string expected";
                  }
                }
                if (W.attributes != null && W.hasOwnProperty("attributes")) {
                  if (!Array.isArray(W.attributes)) {
                    return "attributes: array expected";
                  }
                  for (var J = 0; J < W.attributes.length; ++J) {
                    var X = V1.opentelemetry.proto.common.v1.KeyValue.verify(W.attributes[J]);
                    if (X) {
                      return "attributes." + X;
                    }
                  }
                }
                if (W.droppedAttributesCount != null && W.hasOwnProperty("droppedAttributesCount")) {
                  if (!z1.isInteger(W.droppedAttributesCount)) {
                    return "droppedAttributesCount: integer expected";
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.trace.v1.Span.Link) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.trace.v1.Span.Link();
                if (W.traceId != null) {
                  if (typeof W.traceId === "string") {
                    z1.base64.decode(W.traceId, J.traceId = z1.newBuffer(z1.base64.length(W.traceId)), 0);
                  } else if (W.traceId.length >= 0) {
                    J.traceId = W.traceId;
                  }
                }
                if (W.spanId != null) {
                  if (typeof W.spanId === "string") {
                    z1.base64.decode(W.spanId, J.spanId = z1.newBuffer(z1.base64.length(W.spanId)), 0);
                  } else if (W.spanId.length >= 0) {
                    J.spanId = W.spanId;
                  }
                }
                if (W.traceState != null) {
                  J.traceState = String(W.traceState);
                }
                if (W.attributes) {
                  if (!Array.isArray(W.attributes)) {
                    throw TypeError(".opentelemetry.proto.trace.v1.Span.Link.attributes: array expected");
                  }
                  J.attributes = [];
                  for (var X = 0; X < W.attributes.length; ++X) {
                    if (typeof W.attributes[X] !== "object") {
                      throw TypeError(".opentelemetry.proto.trace.v1.Span.Link.attributes: object expected");
                    }
                    J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(W.attributes[X]);
                  }
                }
                if (W.droppedAttributesCount != null) {
                  J.droppedAttributesCount = W.droppedAttributesCount >>> 0;
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.arrays || J.defaults) {
                  X.attributes = [];
                }
                if (J.defaults) {
                  if (J.bytes === String) {
                    X.traceId = "";
                  } else {
                    X.traceId = [];
                    if (J.bytes !== Array) {
                      X.traceId = z1.newBuffer(X.traceId);
                    }
                  }
                  if (J.bytes === String) {
                    X.spanId = "";
                  } else {
                    X.spanId = [];
                    if (J.bytes !== Array) {
                      X.spanId = z1.newBuffer(X.spanId);
                    }
                  }
                  X.traceState = "";
                  X.droppedAttributesCount = 0;
                }
                if (W.traceId != null && W.hasOwnProperty("traceId")) {
                  X.traceId = J.bytes === String ? z1.base64.encode(W.traceId, 0, W.traceId.length) : J.bytes === Array ? Array.prototype.slice.call(W.traceId) : W.traceId;
                }
                if (W.spanId != null && W.hasOwnProperty("spanId")) {
                  X.spanId = J.bytes === String ? z1.base64.encode(W.spanId, 0, W.spanId.length) : J.bytes === Array ? Array.prototype.slice.call(W.spanId) : W.spanId;
                }
                if (W.traceState != null && W.hasOwnProperty("traceState")) {
                  X.traceState = W.traceState;
                }
                if (W.attributes && W.attributes.length) {
                  X.attributes = [];
                  for (var F = 0; F < W.attributes.length; ++F) {
                    X.attributes[F] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(W.attributes[F], J);
                  }
                }
                if (W.droppedAttributesCount != null && W.hasOwnProperty("droppedAttributesCount")) {
                  X.droppedAttributesCount = W.droppedAttributesCount;
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.trace.v1.Span.Link";
              };
              return Y;
            }();
            return G;
          }();
          Z.Status = function () {
            function G(Y) {
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.message = null;
            G.prototype.code = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.message != null && Object.hasOwnProperty.call(I, "message")) {
                W.uint32(18).string(I.message);
              }
              if (I.code != null && Object.hasOwnProperty.call(I, "code")) {
                W.uint32(24).int32(I.code);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.trace.v1.Status();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 2:
                    {
                      X.message = I.string();
                      break;
                    }
                  case 3:
                    {
                      X.code = I.int32();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.message != null && I.hasOwnProperty("message")) {
                if (!z1.isString(I.message)) {
                  return "message: string expected";
                }
              }
              if (I.code != null && I.hasOwnProperty("code")) {
                switch (I.code) {
                  default:
                    return "code: enum value expected";
                  case 0:
                  case 1:
                  case 2:
                    break;
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.trace.v1.Status) {
                return I;
              }
              var W = new V1.opentelemetry.proto.trace.v1.Status();
              if (I.message != null) {
                W.message = String(I.message);
              }
              switch (I.code) {
                default:
                  if (typeof I.code === "number") {
                    W.code = I.code;
                    break;
                  }
                  break;
                case "STATUS_CODE_UNSET":
                case 0:
                  W.code = 0;
                  break;
                case "STATUS_CODE_OK":
                case 1:
                  W.code = 1;
                  break;
                case "STATUS_CODE_ERROR":
                case 2:
                  W.code = 2;
                  break;
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.defaults) {
                J.message = "";
                J.code = W.enums === String ? "STATUS_CODE_UNSET" : 0;
              }
              if (I.message != null && I.hasOwnProperty("message")) {
                J.message = I.message;
              }
              if (I.code != null && I.hasOwnProperty("code")) {
                J.code = W.enums === String ? V1.opentelemetry.proto.trace.v1.Status.StatusCode[I.code] === undefined ? I.code : V1.opentelemetry.proto.trace.v1.Status.StatusCode[I.code] : I.code;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.trace.v1.Status";
            };
            G.StatusCode = function () {
              var Y = {};
              var I = Object.create(Y);
              I[Y[0] = "STATUS_CODE_UNSET"] = 0;
              I[Y[1] = "STATUS_CODE_OK"] = 1;
              I[Y[2] = "STATUS_CODE_ERROR"] = 2;
              return I;
            }();
            return G;
          }();
          return Z;
        }();
        return Q;
      }();
      B.collector = function () {
        var Q = {};
        Q.trace = function () {
          var Z = {};
          Z.v1 = function () {
            var G = {};
            G.TraceService = function () {
              function Y(I, W, J) {
                mQ.rpc.Service.call(this, I, W, J);
              }
              (Y.prototype = Object.create(mQ.rpc.Service.prototype)).constructor = Y;
              Y.create = function I(W, J, X) {
                return new this(W, J, X);
              };
              Object.defineProperty(Y.prototype.export = function I(W, J) {
                return this.rpcCall(I, V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest, V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse, W, J);
              }, "name", {
                value: "Export"
              });
              return Y;
            }();
            G.ExportTraceServiceRequest = function () {
              function Y(I) {
                this.resourceSpans = [];
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.resourceSpans = z1.emptyArray;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.resourceSpans != null && W.resourceSpans.length) {
                  for (var X = 0; X < W.resourceSpans.length; ++X) {
                    V1.opentelemetry.proto.trace.v1.ResourceSpans.encode(W.resourceSpans[X], J.uint32(10).fork()).ldelim();
                  }
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        if (!F.resourceSpans || !F.resourceSpans.length) {
                          F.resourceSpans = [];
                        }
                        F.resourceSpans.push(V1.opentelemetry.proto.trace.v1.ResourceSpans.decode(W, W.uint32()));
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.resourceSpans != null && W.hasOwnProperty("resourceSpans")) {
                  if (!Array.isArray(W.resourceSpans)) {
                    return "resourceSpans: array expected";
                  }
                  for (var J = 0; J < W.resourceSpans.length; ++J) {
                    var X = V1.opentelemetry.proto.trace.v1.ResourceSpans.verify(W.resourceSpans[J]);
                    if (X) {
                      return "resourceSpans." + X;
                    }
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest();
                if (W.resourceSpans) {
                  if (!Array.isArray(W.resourceSpans)) {
                    throw TypeError(".opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest.resourceSpans: array expected");
                  }
                  J.resourceSpans = [];
                  for (var X = 0; X < W.resourceSpans.length; ++X) {
                    if (typeof W.resourceSpans[X] !== "object") {
                      throw TypeError(".opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest.resourceSpans: object expected");
                    }
                    J.resourceSpans[X] = V1.opentelemetry.proto.trace.v1.ResourceSpans.fromObject(W.resourceSpans[X]);
                  }
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.arrays || J.defaults) {
                  X.resourceSpans = [];
                }
                if (W.resourceSpans && W.resourceSpans.length) {
                  X.resourceSpans = [];
                  for (var F = 0; F < W.resourceSpans.length; ++F) {
                    X.resourceSpans[F] = V1.opentelemetry.proto.trace.v1.ResourceSpans.toObject(W.resourceSpans[F], J);
                  }
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest";
              };
              return Y;
            }();
            G.ExportTraceServiceResponse = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.partialSuccess = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.partialSuccess != null && Object.hasOwnProperty.call(W, "partialSuccess")) {
                  V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess.encode(W.partialSuccess, J.uint32(10).fork()).ldelim();
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.partialSuccess = V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess.decode(W, W.uint32());
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.partialSuccess != null && W.hasOwnProperty("partialSuccess")) {
                  var J = V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess.verify(W.partialSuccess);
                  if (J) {
                    return "partialSuccess." + J;
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse();
                if (W.partialSuccess != null) {
                  if (typeof W.partialSuccess !== "object") {
                    throw TypeError(".opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse.partialSuccess: object expected");
                  }
                  J.partialSuccess = V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess.fromObject(W.partialSuccess);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  X.partialSuccess = null;
                }
                if (W.partialSuccess != null && W.hasOwnProperty("partialSuccess")) {
                  X.partialSuccess = V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess.toObject(W.partialSuccess, J);
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse";
              };
              return Y;
            }();
            G.ExportTracePartialSuccess = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.rejectedSpans = null;
              Y.prototype.errorMessage = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.rejectedSpans != null && Object.hasOwnProperty.call(W, "rejectedSpans")) {
                  J.uint32(8).int64(W.rejectedSpans);
                }
                if (W.errorMessage != null && Object.hasOwnProperty.call(W, "errorMessage")) {
                  J.uint32(18).string(W.errorMessage);
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.rejectedSpans = W.int64();
                        break;
                      }
                    case 2:
                      {
                        F.errorMessage = W.string();
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.rejectedSpans != null && W.hasOwnProperty("rejectedSpans")) {
                  if (!z1.isInteger(W.rejectedSpans) && (!W.rejectedSpans || !z1.isInteger(W.rejectedSpans.low) || !z1.isInteger(W.rejectedSpans.high))) {
                    return "rejectedSpans: integer|Long expected";
                  }
                }
                if (W.errorMessage != null && W.hasOwnProperty("errorMessage")) {
                  if (!z1.isString(W.errorMessage)) {
                    return "errorMessage: string expected";
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess();
                if (W.rejectedSpans != null) {
                  if (z1.Long) {
                    (J.rejectedSpans = z1.Long.fromValue(W.rejectedSpans)).unsigned = false;
                  } else if (typeof W.rejectedSpans === "string") {
                    J.rejectedSpans = parseInt(W.rejectedSpans, 10);
                  } else if (typeof W.rejectedSpans === "number") {
                    J.rejectedSpans = W.rejectedSpans;
                  } else if (typeof W.rejectedSpans === "object") {
                    J.rejectedSpans = new z1.LongBits(W.rejectedSpans.low >>> 0, W.rejectedSpans.high >>> 0).toNumber();
                  }
                }
                if (W.errorMessage != null) {
                  J.errorMessage = String(W.errorMessage);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  if (z1.Long) {
                    var F = new z1.Long(0, 0, false);
                    X.rejectedSpans = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                  } else {
                    X.rejectedSpans = J.longs === String ? "0" : 0;
                  }
                  X.errorMessage = "";
                }
                if (W.rejectedSpans != null && W.hasOwnProperty("rejectedSpans")) {
                  if (typeof W.rejectedSpans === "number") {
                    X.rejectedSpans = J.longs === String ? String(W.rejectedSpans) : W.rejectedSpans;
                  } else {
                    X.rejectedSpans = J.longs === String ? z1.Long.prototype.toString.call(W.rejectedSpans) : J.longs === Number ? new z1.LongBits(W.rejectedSpans.low >>> 0, W.rejectedSpans.high >>> 0).toNumber() : W.rejectedSpans;
                  }
                }
                if (W.errorMessage != null && W.hasOwnProperty("errorMessage")) {
                  X.errorMessage = W.errorMessage;
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.trace.v1.ExportTracePartialSuccess";
              };
              return Y;
            }();
            return G;
          }();
          return Z;
        }();
        Q.metrics = function () {
          var Z = {};
          Z.v1 = function () {
            var G = {};
            G.MetricsService = function () {
              function Y(I, W, J) {
                mQ.rpc.Service.call(this, I, W, J);
              }
              (Y.prototype = Object.create(mQ.rpc.Service.prototype)).constructor = Y;
              Y.create = function I(W, J, X) {
                return new this(W, J, X);
              };
              Object.defineProperty(Y.prototype.export = function I(W, J) {
                return this.rpcCall(I, V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest, V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse, W, J);
              }, "name", {
                value: "Export"
              });
              return Y;
            }();
            G.ExportMetricsServiceRequest = function () {
              function Y(I) {
                this.resourceMetrics = [];
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.resourceMetrics = z1.emptyArray;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.resourceMetrics != null && W.resourceMetrics.length) {
                  for (var X = 0; X < W.resourceMetrics.length; ++X) {
                    V1.opentelemetry.proto.metrics.v1.ResourceMetrics.encode(W.resourceMetrics[X], J.uint32(10).fork()).ldelim();
                  }
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        if (!F.resourceMetrics || !F.resourceMetrics.length) {
                          F.resourceMetrics = [];
                        }
                        F.resourceMetrics.push(V1.opentelemetry.proto.metrics.v1.ResourceMetrics.decode(W, W.uint32()));
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.resourceMetrics != null && W.hasOwnProperty("resourceMetrics")) {
                  if (!Array.isArray(W.resourceMetrics)) {
                    return "resourceMetrics: array expected";
                  }
                  for (var J = 0; J < W.resourceMetrics.length; ++J) {
                    var X = V1.opentelemetry.proto.metrics.v1.ResourceMetrics.verify(W.resourceMetrics[J]);
                    if (X) {
                      return "resourceMetrics." + X;
                    }
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest();
                if (W.resourceMetrics) {
                  if (!Array.isArray(W.resourceMetrics)) {
                    throw TypeError(".opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest.resourceMetrics: array expected");
                  }
                  J.resourceMetrics = [];
                  for (var X = 0; X < W.resourceMetrics.length; ++X) {
                    if (typeof W.resourceMetrics[X] !== "object") {
                      throw TypeError(".opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest.resourceMetrics: object expected");
                    }
                    J.resourceMetrics[X] = V1.opentelemetry.proto.metrics.v1.ResourceMetrics.fromObject(W.resourceMetrics[X]);
                  }
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.arrays || J.defaults) {
                  X.resourceMetrics = [];
                }
                if (W.resourceMetrics && W.resourceMetrics.length) {
                  X.resourceMetrics = [];
                  for (var F = 0; F < W.resourceMetrics.length; ++F) {
                    X.resourceMetrics[F] = V1.opentelemetry.proto.metrics.v1.ResourceMetrics.toObject(W.resourceMetrics[F], J);
                  }
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest";
              };
              return Y;
            }();
            G.ExportMetricsServiceResponse = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.partialSuccess = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.partialSuccess != null && Object.hasOwnProperty.call(W, "partialSuccess")) {
                  V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess.encode(W.partialSuccess, J.uint32(10).fork()).ldelim();
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.partialSuccess = V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess.decode(W, W.uint32());
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.partialSuccess != null && W.hasOwnProperty("partialSuccess")) {
                  var J = V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess.verify(W.partialSuccess);
                  if (J) {
                    return "partialSuccess." + J;
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse();
                if (W.partialSuccess != null) {
                  if (typeof W.partialSuccess !== "object") {
                    throw TypeError(".opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse.partialSuccess: object expected");
                  }
                  J.partialSuccess = V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess.fromObject(W.partialSuccess);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  X.partialSuccess = null;
                }
                if (W.partialSuccess != null && W.hasOwnProperty("partialSuccess")) {
                  X.partialSuccess = V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess.toObject(W.partialSuccess, J);
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse";
              };
              return Y;
            }();
            G.ExportMetricsPartialSuccess = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.rejectedDataPoints = null;
              Y.prototype.errorMessage = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.rejectedDataPoints != null && Object.hasOwnProperty.call(W, "rejectedDataPoints")) {
                  J.uint32(8).int64(W.rejectedDataPoints);
                }
                if (W.errorMessage != null && Object.hasOwnProperty.call(W, "errorMessage")) {
                  J.uint32(18).string(W.errorMessage);
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.rejectedDataPoints = W.int64();
                        break;
                      }
                    case 2:
                      {
                        F.errorMessage = W.string();
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.rejectedDataPoints != null && W.hasOwnProperty("rejectedDataPoints")) {
                  if (!z1.isInteger(W.rejectedDataPoints) && (!W.rejectedDataPoints || !z1.isInteger(W.rejectedDataPoints.low) || !z1.isInteger(W.rejectedDataPoints.high))) {
                    return "rejectedDataPoints: integer|Long expected";
                  }
                }
                if (W.errorMessage != null && W.hasOwnProperty("errorMessage")) {
                  if (!z1.isString(W.errorMessage)) {
                    return "errorMessage: string expected";
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess();
                if (W.rejectedDataPoints != null) {
                  if (z1.Long) {
                    (J.rejectedDataPoints = z1.Long.fromValue(W.rejectedDataPoints)).unsigned = false;
                  } else if (typeof W.rejectedDataPoints === "string") {
                    J.rejectedDataPoints = parseInt(W.rejectedDataPoints, 10);
                  } else if (typeof W.rejectedDataPoints === "number") {
                    J.rejectedDataPoints = W.rejectedDataPoints;
                  } else if (typeof W.rejectedDataPoints === "object") {
                    J.rejectedDataPoints = new z1.LongBits(W.rejectedDataPoints.low >>> 0, W.rejectedDataPoints.high >>> 0).toNumber();
                  }
                }
                if (W.errorMessage != null) {
                  J.errorMessage = String(W.errorMessage);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  if (z1.Long) {
                    var F = new z1.Long(0, 0, false);
                    X.rejectedDataPoints = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                  } else {
                    X.rejectedDataPoints = J.longs === String ? "0" : 0;
                  }
                  X.errorMessage = "";
                }
                if (W.rejectedDataPoints != null && W.hasOwnProperty("rejectedDataPoints")) {
                  if (typeof W.rejectedDataPoints === "number") {
                    X.rejectedDataPoints = J.longs === String ? String(W.rejectedDataPoints) : W.rejectedDataPoints;
                  } else {
                    X.rejectedDataPoints = J.longs === String ? z1.Long.prototype.toString.call(W.rejectedDataPoints) : J.longs === Number ? new z1.LongBits(W.rejectedDataPoints.low >>> 0, W.rejectedDataPoints.high >>> 0).toNumber() : W.rejectedDataPoints;
                  }
                }
                if (W.errorMessage != null && W.hasOwnProperty("errorMessage")) {
                  X.errorMessage = W.errorMessage;
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.metrics.v1.ExportMetricsPartialSuccess";
              };
              return Y;
            }();
            return G;
          }();
          return Z;
        }();
        Q.logs = function () {
          var Z = {};
          Z.v1 = function () {
            var G = {};
            G.LogsService = function () {
              function Y(I, W, J) {
                mQ.rpc.Service.call(this, I, W, J);
              }
              (Y.prototype = Object.create(mQ.rpc.Service.prototype)).constructor = Y;
              Y.create = function I(W, J, X) {
                return new this(W, J, X);
              };
              Object.defineProperty(Y.prototype.export = function I(W, J) {
                return this.rpcCall(I, V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest, V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse, W, J);
              }, "name", {
                value: "Export"
              });
              return Y;
            }();
            G.ExportLogsServiceRequest = function () {
              function Y(I) {
                this.resourceLogs = [];
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.resourceLogs = z1.emptyArray;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.resourceLogs != null && W.resourceLogs.length) {
                  for (var X = 0; X < W.resourceLogs.length; ++X) {
                    V1.opentelemetry.proto.logs.v1.ResourceLogs.encode(W.resourceLogs[X], J.uint32(10).fork()).ldelim();
                  }
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        if (!F.resourceLogs || !F.resourceLogs.length) {
                          F.resourceLogs = [];
                        }
                        F.resourceLogs.push(V1.opentelemetry.proto.logs.v1.ResourceLogs.decode(W, W.uint32()));
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.resourceLogs != null && W.hasOwnProperty("resourceLogs")) {
                  if (!Array.isArray(W.resourceLogs)) {
                    return "resourceLogs: array expected";
                  }
                  for (var J = 0; J < W.resourceLogs.length; ++J) {
                    var X = V1.opentelemetry.proto.logs.v1.ResourceLogs.verify(W.resourceLogs[J]);
                    if (X) {
                      return "resourceLogs." + X;
                    }
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest();
                if (W.resourceLogs) {
                  if (!Array.isArray(W.resourceLogs)) {
                    throw TypeError(".opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest.resourceLogs: array expected");
                  }
                  J.resourceLogs = [];
                  for (var X = 0; X < W.resourceLogs.length; ++X) {
                    if (typeof W.resourceLogs[X] !== "object") {
                      throw TypeError(".opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest.resourceLogs: object expected");
                    }
                    J.resourceLogs[X] = V1.opentelemetry.proto.logs.v1.ResourceLogs.fromObject(W.resourceLogs[X]);
                  }
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.arrays || J.defaults) {
                  X.resourceLogs = [];
                }
                if (W.resourceLogs && W.resourceLogs.length) {
                  X.resourceLogs = [];
                  for (var F = 0; F < W.resourceLogs.length; ++F) {
                    X.resourceLogs[F] = V1.opentelemetry.proto.logs.v1.ResourceLogs.toObject(W.resourceLogs[F], J);
                  }
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest";
              };
              return Y;
            }();
            G.ExportLogsServiceResponse = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.partialSuccess = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.partialSuccess != null && Object.hasOwnProperty.call(W, "partialSuccess")) {
                  V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess.encode(W.partialSuccess, J.uint32(10).fork()).ldelim();
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.partialSuccess = V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess.decode(W, W.uint32());
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.partialSuccess != null && W.hasOwnProperty("partialSuccess")) {
                  var J = V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess.verify(W.partialSuccess);
                  if (J) {
                    return "partialSuccess." + J;
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse();
                if (W.partialSuccess != null) {
                  if (typeof W.partialSuccess !== "object") {
                    throw TypeError(".opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse.partialSuccess: object expected");
                  }
                  J.partialSuccess = V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess.fromObject(W.partialSuccess);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  X.partialSuccess = null;
                }
                if (W.partialSuccess != null && W.hasOwnProperty("partialSuccess")) {
                  X.partialSuccess = V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess.toObject(W.partialSuccess, J);
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse";
              };
              return Y;
            }();
            G.ExportLogsPartialSuccess = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.rejectedLogRecords = null;
              Y.prototype.errorMessage = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.rejectedLogRecords != null && Object.hasOwnProperty.call(W, "rejectedLogRecords")) {
                  J.uint32(8).int64(W.rejectedLogRecords);
                }
                if (W.errorMessage != null && Object.hasOwnProperty.call(W, "errorMessage")) {
                  J.uint32(18).string(W.errorMessage);
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.rejectedLogRecords = W.int64();
                        break;
                      }
                    case 2:
                      {
                        F.errorMessage = W.string();
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.rejectedLogRecords != null && W.hasOwnProperty("rejectedLogRecords")) {
                  if (!z1.isInteger(W.rejectedLogRecords) && (!W.rejectedLogRecords || !z1.isInteger(W.rejectedLogRecords.low) || !z1.isInteger(W.rejectedLogRecords.high))) {
                    return "rejectedLogRecords: integer|Long expected";
                  }
                }
                if (W.errorMessage != null && W.hasOwnProperty("errorMessage")) {
                  if (!z1.isString(W.errorMessage)) {
                    return "errorMessage: string expected";
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess();
                if (W.rejectedLogRecords != null) {
                  if (z1.Long) {
                    (J.rejectedLogRecords = z1.Long.fromValue(W.rejectedLogRecords)).unsigned = false;
                  } else if (typeof W.rejectedLogRecords === "string") {
                    J.rejectedLogRecords = parseInt(W.rejectedLogRecords, 10);
                  } else if (typeof W.rejectedLogRecords === "number") {
                    J.rejectedLogRecords = W.rejectedLogRecords;
                  } else if (typeof W.rejectedLogRecords === "object") {
                    J.rejectedLogRecords = new z1.LongBits(W.rejectedLogRecords.low >>> 0, W.rejectedLogRecords.high >>> 0).toNumber();
                  }
                }
                if (W.errorMessage != null) {
                  J.errorMessage = String(W.errorMessage);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  if (z1.Long) {
                    var F = new z1.Long(0, 0, false);
                    X.rejectedLogRecords = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                  } else {
                    X.rejectedLogRecords = J.longs === String ? "0" : 0;
                  }
                  X.errorMessage = "";
                }
                if (W.rejectedLogRecords != null && W.hasOwnProperty("rejectedLogRecords")) {
                  if (typeof W.rejectedLogRecords === "number") {
                    X.rejectedLogRecords = J.longs === String ? String(W.rejectedLogRecords) : W.rejectedLogRecords;
                  } else {
                    X.rejectedLogRecords = J.longs === String ? z1.Long.prototype.toString.call(W.rejectedLogRecords) : J.longs === Number ? new z1.LongBits(W.rejectedLogRecords.low >>> 0, W.rejectedLogRecords.high >>> 0).toNumber() : W.rejectedLogRecords;
                  }
                }
                if (W.errorMessage != null && W.hasOwnProperty("errorMessage")) {
                  X.errorMessage = W.errorMessage;
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.collector.logs.v1.ExportLogsPartialSuccess";
              };
              return Y;
            }();
            return G;
          }();
          return Z;
        }();
        return Q;
      }();
      B.metrics = function () {
        var Q = {};
        Q.v1 = function () {
          var Z = {};
          Z.MetricsData = function () {
            function G(Y) {
              this.resourceMetrics = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.resourceMetrics = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.resourceMetrics != null && I.resourceMetrics.length) {
                for (var J = 0; J < I.resourceMetrics.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.ResourceMetrics.encode(I.resourceMetrics[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.MetricsData();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.resourceMetrics || !X.resourceMetrics.length) {
                        X.resourceMetrics = [];
                      }
                      X.resourceMetrics.push(V1.opentelemetry.proto.metrics.v1.ResourceMetrics.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.resourceMetrics != null && I.hasOwnProperty("resourceMetrics")) {
                if (!Array.isArray(I.resourceMetrics)) {
                  return "resourceMetrics: array expected";
                }
                for (var W = 0; W < I.resourceMetrics.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.ResourceMetrics.verify(I.resourceMetrics[W]);
                  if (J) {
                    return "resourceMetrics." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.MetricsData) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.MetricsData();
              if (I.resourceMetrics) {
                if (!Array.isArray(I.resourceMetrics)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.MetricsData.resourceMetrics: array expected");
                }
                W.resourceMetrics = [];
                for (var J = 0; J < I.resourceMetrics.length; ++J) {
                  if (typeof I.resourceMetrics[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.MetricsData.resourceMetrics: object expected");
                  }
                  W.resourceMetrics[J] = V1.opentelemetry.proto.metrics.v1.ResourceMetrics.fromObject(I.resourceMetrics[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.resourceMetrics = [];
              }
              if (I.resourceMetrics && I.resourceMetrics.length) {
                J.resourceMetrics = [];
                for (var X = 0; X < I.resourceMetrics.length; ++X) {
                  J.resourceMetrics[X] = V1.opentelemetry.proto.metrics.v1.ResourceMetrics.toObject(I.resourceMetrics[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.MetricsData";
            };
            return G;
          }();
          Z.ResourceMetrics = function () {
            function G(Y) {
              this.scopeMetrics = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.resource = null;
            G.prototype.scopeMetrics = z1.emptyArray;
            G.prototype.schemaUrl = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.resource != null && Object.hasOwnProperty.call(I, "resource")) {
                V1.opentelemetry.proto.resource.v1.Resource.encode(I.resource, W.uint32(10).fork()).ldelim();
              }
              if (I.scopeMetrics != null && I.scopeMetrics.length) {
                for (var J = 0; J < I.scopeMetrics.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.ScopeMetrics.encode(I.scopeMetrics[J], W.uint32(18).fork()).ldelim();
                }
              }
              if (I.schemaUrl != null && Object.hasOwnProperty.call(I, "schemaUrl")) {
                W.uint32(26).string(I.schemaUrl);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.ResourceMetrics();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.resource = V1.opentelemetry.proto.resource.v1.Resource.decode(I, I.uint32());
                      break;
                    }
                  case 2:
                    {
                      if (!X.scopeMetrics || !X.scopeMetrics.length) {
                        X.scopeMetrics = [];
                      }
                      X.scopeMetrics.push(V1.opentelemetry.proto.metrics.v1.ScopeMetrics.decode(I, I.uint32()));
                      break;
                    }
                  case 3:
                    {
                      X.schemaUrl = I.string();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.resource != null && I.hasOwnProperty("resource")) {
                var W = V1.opentelemetry.proto.resource.v1.Resource.verify(I.resource);
                if (W) {
                  return "resource." + W;
                }
              }
              if (I.scopeMetrics != null && I.hasOwnProperty("scopeMetrics")) {
                if (!Array.isArray(I.scopeMetrics)) {
                  return "scopeMetrics: array expected";
                }
                for (var J = 0; J < I.scopeMetrics.length; ++J) {
                  var W = V1.opentelemetry.proto.metrics.v1.ScopeMetrics.verify(I.scopeMetrics[J]);
                  if (W) {
                    return "scopeMetrics." + W;
                  }
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                if (!z1.isString(I.schemaUrl)) {
                  return "schemaUrl: string expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.ResourceMetrics) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.ResourceMetrics();
              if (I.resource != null) {
                if (typeof I.resource !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ResourceMetrics.resource: object expected");
                }
                W.resource = V1.opentelemetry.proto.resource.v1.Resource.fromObject(I.resource);
              }
              if (I.scopeMetrics) {
                if (!Array.isArray(I.scopeMetrics)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ResourceMetrics.scopeMetrics: array expected");
                }
                W.scopeMetrics = [];
                for (var J = 0; J < I.scopeMetrics.length; ++J) {
                  if (typeof I.scopeMetrics[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.ResourceMetrics.scopeMetrics: object expected");
                  }
                  W.scopeMetrics[J] = V1.opentelemetry.proto.metrics.v1.ScopeMetrics.fromObject(I.scopeMetrics[J]);
                }
              }
              if (I.schemaUrl != null) {
                W.schemaUrl = String(I.schemaUrl);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.scopeMetrics = [];
              }
              if (W.defaults) {
                J.resource = null;
                J.schemaUrl = "";
              }
              if (I.resource != null && I.hasOwnProperty("resource")) {
                J.resource = V1.opentelemetry.proto.resource.v1.Resource.toObject(I.resource, W);
              }
              if (I.scopeMetrics && I.scopeMetrics.length) {
                J.scopeMetrics = [];
                for (var X = 0; X < I.scopeMetrics.length; ++X) {
                  J.scopeMetrics[X] = V1.opentelemetry.proto.metrics.v1.ScopeMetrics.toObject(I.scopeMetrics[X], W);
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                J.schemaUrl = I.schemaUrl;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.ResourceMetrics";
            };
            return G;
          }();
          Z.ScopeMetrics = function () {
            function G(Y) {
              this.metrics = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.scope = null;
            G.prototype.metrics = z1.emptyArray;
            G.prototype.schemaUrl = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.scope != null && Object.hasOwnProperty.call(I, "scope")) {
                V1.opentelemetry.proto.common.v1.InstrumentationScope.encode(I.scope, W.uint32(10).fork()).ldelim();
              }
              if (I.metrics != null && I.metrics.length) {
                for (var J = 0; J < I.metrics.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.Metric.encode(I.metrics[J], W.uint32(18).fork()).ldelim();
                }
              }
              if (I.schemaUrl != null && Object.hasOwnProperty.call(I, "schemaUrl")) {
                W.uint32(26).string(I.schemaUrl);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.ScopeMetrics();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.decode(I, I.uint32());
                      break;
                    }
                  case 2:
                    {
                      if (!X.metrics || !X.metrics.length) {
                        X.metrics = [];
                      }
                      X.metrics.push(V1.opentelemetry.proto.metrics.v1.Metric.decode(I, I.uint32()));
                      break;
                    }
                  case 3:
                    {
                      X.schemaUrl = I.string();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.scope != null && I.hasOwnProperty("scope")) {
                var W = V1.opentelemetry.proto.common.v1.InstrumentationScope.verify(I.scope);
                if (W) {
                  return "scope." + W;
                }
              }
              if (I.metrics != null && I.hasOwnProperty("metrics")) {
                if (!Array.isArray(I.metrics)) {
                  return "metrics: array expected";
                }
                for (var J = 0; J < I.metrics.length; ++J) {
                  var W = V1.opentelemetry.proto.metrics.v1.Metric.verify(I.metrics[J]);
                  if (W) {
                    return "metrics." + W;
                  }
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                if (!z1.isString(I.schemaUrl)) {
                  return "schemaUrl: string expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.ScopeMetrics) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.ScopeMetrics();
              if (I.scope != null) {
                if (typeof I.scope !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ScopeMetrics.scope: object expected");
                }
                W.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.fromObject(I.scope);
              }
              if (I.metrics) {
                if (!Array.isArray(I.metrics)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ScopeMetrics.metrics: array expected");
                }
                W.metrics = [];
                for (var J = 0; J < I.metrics.length; ++J) {
                  if (typeof I.metrics[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.ScopeMetrics.metrics: object expected");
                  }
                  W.metrics[J] = V1.opentelemetry.proto.metrics.v1.Metric.fromObject(I.metrics[J]);
                }
              }
              if (I.schemaUrl != null) {
                W.schemaUrl = String(I.schemaUrl);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.metrics = [];
              }
              if (W.defaults) {
                J.scope = null;
                J.schemaUrl = "";
              }
              if (I.scope != null && I.hasOwnProperty("scope")) {
                J.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.toObject(I.scope, W);
              }
              if (I.metrics && I.metrics.length) {
                J.metrics = [];
                for (var X = 0; X < I.metrics.length; ++X) {
                  J.metrics[X] = V1.opentelemetry.proto.metrics.v1.Metric.toObject(I.metrics[X], W);
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                J.schemaUrl = I.schemaUrl;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.ScopeMetrics";
            };
            return G;
          }();
          Z.Metric = function () {
            function G(I) {
              if (I) {
                for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                  if (I[W[J]] != null) {
                    this[W[J]] = I[W[J]];
                  }
                }
              }
            }
            G.prototype.name = null;
            G.prototype.description = null;
            G.prototype.unit = null;
            G.prototype.gauge = null;
            G.prototype.sum = null;
            G.prototype.histogram = null;
            G.prototype.exponentialHistogram = null;
            G.prototype.summary = null;
            var Y;
            Object.defineProperty(G.prototype, "data", {
              get: z1.oneOfGetter(Y = ["gauge", "sum", "histogram", "exponentialHistogram", "summary"]),
              set: z1.oneOfSetter(Y)
            });
            G.create = function I(W) {
              return new G(W);
            };
            G.encode = function I(W, J) {
              if (!J) {
                J = V4.create();
              }
              if (W.name != null && Object.hasOwnProperty.call(W, "name")) {
                J.uint32(10).string(W.name);
              }
              if (W.description != null && Object.hasOwnProperty.call(W, "description")) {
                J.uint32(18).string(W.description);
              }
              if (W.unit != null && Object.hasOwnProperty.call(W, "unit")) {
                J.uint32(26).string(W.unit);
              }
              if (W.gauge != null && Object.hasOwnProperty.call(W, "gauge")) {
                V1.opentelemetry.proto.metrics.v1.Gauge.encode(W.gauge, J.uint32(42).fork()).ldelim();
              }
              if (W.sum != null && Object.hasOwnProperty.call(W, "sum")) {
                V1.opentelemetry.proto.metrics.v1.Sum.encode(W.sum, J.uint32(58).fork()).ldelim();
              }
              if (W.histogram != null && Object.hasOwnProperty.call(W, "histogram")) {
                V1.opentelemetry.proto.metrics.v1.Histogram.encode(W.histogram, J.uint32(74).fork()).ldelim();
              }
              if (W.exponentialHistogram != null && Object.hasOwnProperty.call(W, "exponentialHistogram")) {
                V1.opentelemetry.proto.metrics.v1.ExponentialHistogram.encode(W.exponentialHistogram, J.uint32(82).fork()).ldelim();
              }
              if (W.summary != null && Object.hasOwnProperty.call(W, "summary")) {
                V1.opentelemetry.proto.metrics.v1.Summary.encode(W.summary, J.uint32(90).fork()).ldelim();
              }
              return J;
            };
            G.encodeDelimited = function I(W, J) {
              return this.encode(W, J).ldelim();
            };
            G.decode = function I(W, J) {
              if (!(W instanceof m0)) {
                W = m0.create(W);
              }
              var X = J === undefined ? W.len : W.pos + J;
              var F = new V1.opentelemetry.proto.metrics.v1.Metric();
              while (W.pos < X) {
                var V = W.uint32();
                switch (V >>> 3) {
                  case 1:
                    {
                      F.name = W.string();
                      break;
                    }
                  case 2:
                    {
                      F.description = W.string();
                      break;
                    }
                  case 3:
                    {
                      F.unit = W.string();
                      break;
                    }
                  case 5:
                    {
                      F.gauge = V1.opentelemetry.proto.metrics.v1.Gauge.decode(W, W.uint32());
                      break;
                    }
                  case 7:
                    {
                      F.sum = V1.opentelemetry.proto.metrics.v1.Sum.decode(W, W.uint32());
                      break;
                    }
                  case 9:
                    {
                      F.histogram = V1.opentelemetry.proto.metrics.v1.Histogram.decode(W, W.uint32());
                      break;
                    }
                  case 10:
                    {
                      F.exponentialHistogram = V1.opentelemetry.proto.metrics.v1.ExponentialHistogram.decode(W, W.uint32());
                      break;
                    }
                  case 11:
                    {
                      F.summary = V1.opentelemetry.proto.metrics.v1.Summary.decode(W, W.uint32());
                      break;
                    }
                  default:
                    W.skipType(V & 7);
                    break;
                }
              }
              return F;
            };
            G.decodeDelimited = function I(W) {
              if (!(W instanceof m0)) {
                W = new m0(W);
              }
              return this.decode(W, W.uint32());
            };
            G.verify = function I(W) {
              if (typeof W !== "object" || W === null) {
                return "object expected";
              }
              var J = {};
              if (W.name != null && W.hasOwnProperty("name")) {
                if (!z1.isString(W.name)) {
                  return "name: string expected";
                }
              }
              if (W.description != null && W.hasOwnProperty("description")) {
                if (!z1.isString(W.description)) {
                  return "description: string expected";
                }
              }
              if (W.unit != null && W.hasOwnProperty("unit")) {
                if (!z1.isString(W.unit)) {
                  return "unit: string expected";
                }
              }
              if (W.gauge != null && W.hasOwnProperty("gauge")) {
                J.data = 1;
                {
                  var X = V1.opentelemetry.proto.metrics.v1.Gauge.verify(W.gauge);
                  if (X) {
                    return "gauge." + X;
                  }
                }
              }
              if (W.sum != null && W.hasOwnProperty("sum")) {
                if (J.data === 1) {
                  return "data: multiple values";
                }
                J.data = 1;
                {
                  var X = V1.opentelemetry.proto.metrics.v1.Sum.verify(W.sum);
                  if (X) {
                    return "sum." + X;
                  }
                }
              }
              if (W.histogram != null && W.hasOwnProperty("histogram")) {
                if (J.data === 1) {
                  return "data: multiple values";
                }
                J.data = 1;
                {
                  var X = V1.opentelemetry.proto.metrics.v1.Histogram.verify(W.histogram);
                  if (X) {
                    return "histogram." + X;
                  }
                }
              }
              if (W.exponentialHistogram != null && W.hasOwnProperty("exponentialHistogram")) {
                if (J.data === 1) {
                  return "data: multiple values";
                }
                J.data = 1;
                {
                  var X = V1.opentelemetry.proto.metrics.v1.ExponentialHistogram.verify(W.exponentialHistogram);
                  if (X) {
                    return "exponentialHistogram." + X;
                  }
                }
              }
              if (W.summary != null && W.hasOwnProperty("summary")) {
                if (J.data === 1) {
                  return "data: multiple values";
                }
                J.data = 1;
                {
                  var X = V1.opentelemetry.proto.metrics.v1.Summary.verify(W.summary);
                  if (X) {
                    return "summary." + X;
                  }
                }
              }
              return null;
            };
            G.fromObject = function I(W) {
              if (W instanceof V1.opentelemetry.proto.metrics.v1.Metric) {
                return W;
              }
              var J = new V1.opentelemetry.proto.metrics.v1.Metric();
              if (W.name != null) {
                J.name = String(W.name);
              }
              if (W.description != null) {
                J.description = String(W.description);
              }
              if (W.unit != null) {
                J.unit = String(W.unit);
              }
              if (W.gauge != null) {
                if (typeof W.gauge !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Metric.gauge: object expected");
                }
                J.gauge = V1.opentelemetry.proto.metrics.v1.Gauge.fromObject(W.gauge);
              }
              if (W.sum != null) {
                if (typeof W.sum !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Metric.sum: object expected");
                }
                J.sum = V1.opentelemetry.proto.metrics.v1.Sum.fromObject(W.sum);
              }
              if (W.histogram != null) {
                if (typeof W.histogram !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Metric.histogram: object expected");
                }
                J.histogram = V1.opentelemetry.proto.metrics.v1.Histogram.fromObject(W.histogram);
              }
              if (W.exponentialHistogram != null) {
                if (typeof W.exponentialHistogram !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Metric.exponentialHistogram: object expected");
                }
                J.exponentialHistogram = V1.opentelemetry.proto.metrics.v1.ExponentialHistogram.fromObject(W.exponentialHistogram);
              }
              if (W.summary != null) {
                if (typeof W.summary !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Metric.summary: object expected");
                }
                J.summary = V1.opentelemetry.proto.metrics.v1.Summary.fromObject(W.summary);
              }
              return J;
            };
            G.toObject = function I(W, J) {
              if (!J) {
                J = {};
              }
              var X = {};
              if (J.defaults) {
                X.name = "";
                X.description = "";
                X.unit = "";
              }
              if (W.name != null && W.hasOwnProperty("name")) {
                X.name = W.name;
              }
              if (W.description != null && W.hasOwnProperty("description")) {
                X.description = W.description;
              }
              if (W.unit != null && W.hasOwnProperty("unit")) {
                X.unit = W.unit;
              }
              if (W.gauge != null && W.hasOwnProperty("gauge")) {
                X.gauge = V1.opentelemetry.proto.metrics.v1.Gauge.toObject(W.gauge, J);
                if (J.oneofs) {
                  X.data = "gauge";
                }
              }
              if (W.sum != null && W.hasOwnProperty("sum")) {
                X.sum = V1.opentelemetry.proto.metrics.v1.Sum.toObject(W.sum, J);
                if (J.oneofs) {
                  X.data = "sum";
                }
              }
              if (W.histogram != null && W.hasOwnProperty("histogram")) {
                X.histogram = V1.opentelemetry.proto.metrics.v1.Histogram.toObject(W.histogram, J);
                if (J.oneofs) {
                  X.data = "histogram";
                }
              }
              if (W.exponentialHistogram != null && W.hasOwnProperty("exponentialHistogram")) {
                X.exponentialHistogram = V1.opentelemetry.proto.metrics.v1.ExponentialHistogram.toObject(W.exponentialHistogram, J);
                if (J.oneofs) {
                  X.data = "exponentialHistogram";
                }
              }
              if (W.summary != null && W.hasOwnProperty("summary")) {
                X.summary = V1.opentelemetry.proto.metrics.v1.Summary.toObject(W.summary, J);
                if (J.oneofs) {
                  X.data = "summary";
                }
              }
              return X;
            };
            G.prototype.toJSON = function I() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function I(W = "type.googleapis.com") {
              return W + "/opentelemetry.proto.metrics.v1.Metric";
            };
            return G;
          }();
          Z.Gauge = function () {
            function G(Y) {
              this.dataPoints = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.dataPoints = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.dataPoints != null && I.dataPoints.length) {
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.NumberDataPoint.encode(I.dataPoints[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.Gauge();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.dataPoints || !X.dataPoints.length) {
                        X.dataPoints = [];
                      }
                      X.dataPoints.push(V1.opentelemetry.proto.metrics.v1.NumberDataPoint.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.dataPoints != null && I.hasOwnProperty("dataPoints")) {
                if (!Array.isArray(I.dataPoints)) {
                  return "dataPoints: array expected";
                }
                for (var W = 0; W < I.dataPoints.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.NumberDataPoint.verify(I.dataPoints[W]);
                  if (J) {
                    return "dataPoints." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.Gauge) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.Gauge();
              if (I.dataPoints) {
                if (!Array.isArray(I.dataPoints)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Gauge.dataPoints: array expected");
                }
                W.dataPoints = [];
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  if (typeof I.dataPoints[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.Gauge.dataPoints: object expected");
                  }
                  W.dataPoints[J] = V1.opentelemetry.proto.metrics.v1.NumberDataPoint.fromObject(I.dataPoints[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.dataPoints = [];
              }
              if (I.dataPoints && I.dataPoints.length) {
                J.dataPoints = [];
                for (var X = 0; X < I.dataPoints.length; ++X) {
                  J.dataPoints[X] = V1.opentelemetry.proto.metrics.v1.NumberDataPoint.toObject(I.dataPoints[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.Gauge";
            };
            return G;
          }();
          Z.Sum = function () {
            function G(Y) {
              this.dataPoints = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.dataPoints = z1.emptyArray;
            G.prototype.aggregationTemporality = null;
            G.prototype.isMonotonic = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.dataPoints != null && I.dataPoints.length) {
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.NumberDataPoint.encode(I.dataPoints[J], W.uint32(10).fork()).ldelim();
                }
              }
              if (I.aggregationTemporality != null && Object.hasOwnProperty.call(I, "aggregationTemporality")) {
                W.uint32(16).int32(I.aggregationTemporality);
              }
              if (I.isMonotonic != null && Object.hasOwnProperty.call(I, "isMonotonic")) {
                W.uint32(24).bool(I.isMonotonic);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.Sum();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.dataPoints || !X.dataPoints.length) {
                        X.dataPoints = [];
                      }
                      X.dataPoints.push(V1.opentelemetry.proto.metrics.v1.NumberDataPoint.decode(I, I.uint32()));
                      break;
                    }
                  case 2:
                    {
                      X.aggregationTemporality = I.int32();
                      break;
                    }
                  case 3:
                    {
                      X.isMonotonic = I.bool();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.dataPoints != null && I.hasOwnProperty("dataPoints")) {
                if (!Array.isArray(I.dataPoints)) {
                  return "dataPoints: array expected";
                }
                for (var W = 0; W < I.dataPoints.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.NumberDataPoint.verify(I.dataPoints[W]);
                  if (J) {
                    return "dataPoints." + J;
                  }
                }
              }
              if (I.aggregationTemporality != null && I.hasOwnProperty("aggregationTemporality")) {
                switch (I.aggregationTemporality) {
                  default:
                    return "aggregationTemporality: enum value expected";
                  case 0:
                  case 1:
                  case 2:
                    break;
                }
              }
              if (I.isMonotonic != null && I.hasOwnProperty("isMonotonic")) {
                if (typeof I.isMonotonic !== "boolean") {
                  return "isMonotonic: boolean expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.Sum) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.Sum();
              if (I.dataPoints) {
                if (!Array.isArray(I.dataPoints)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Sum.dataPoints: array expected");
                }
                W.dataPoints = [];
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  if (typeof I.dataPoints[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.Sum.dataPoints: object expected");
                  }
                  W.dataPoints[J] = V1.opentelemetry.proto.metrics.v1.NumberDataPoint.fromObject(I.dataPoints[J]);
                }
              }
              switch (I.aggregationTemporality) {
                default:
                  if (typeof I.aggregationTemporality === "number") {
                    W.aggregationTemporality = I.aggregationTemporality;
                    break;
                  }
                  break;
                case "AGGREGATION_TEMPORALITY_UNSPECIFIED":
                case 0:
                  W.aggregationTemporality = 0;
                  break;
                case "AGGREGATION_TEMPORALITY_DELTA":
                case 1:
                  W.aggregationTemporality = 1;
                  break;
                case "AGGREGATION_TEMPORALITY_CUMULATIVE":
                case 2:
                  W.aggregationTemporality = 2;
                  break;
              }
              if (I.isMonotonic != null) {
                W.isMonotonic = Boolean(I.isMonotonic);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.dataPoints = [];
              }
              if (W.defaults) {
                J.aggregationTemporality = W.enums === String ? "AGGREGATION_TEMPORALITY_UNSPECIFIED" : 0;
                J.isMonotonic = false;
              }
              if (I.dataPoints && I.dataPoints.length) {
                J.dataPoints = [];
                for (var X = 0; X < I.dataPoints.length; ++X) {
                  J.dataPoints[X] = V1.opentelemetry.proto.metrics.v1.NumberDataPoint.toObject(I.dataPoints[X], W);
                }
              }
              if (I.aggregationTemporality != null && I.hasOwnProperty("aggregationTemporality")) {
                J.aggregationTemporality = W.enums === String ? V1.opentelemetry.proto.metrics.v1.AggregationTemporality[I.aggregationTemporality] === undefined ? I.aggregationTemporality : V1.opentelemetry.proto.metrics.v1.AggregationTemporality[I.aggregationTemporality] : I.aggregationTemporality;
              }
              if (I.isMonotonic != null && I.hasOwnProperty("isMonotonic")) {
                J.isMonotonic = I.isMonotonic;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.Sum";
            };
            return G;
          }();
          Z.Histogram = function () {
            function G(Y) {
              this.dataPoints = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.dataPoints = z1.emptyArray;
            G.prototype.aggregationTemporality = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.dataPoints != null && I.dataPoints.length) {
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.HistogramDataPoint.encode(I.dataPoints[J], W.uint32(10).fork()).ldelim();
                }
              }
              if (I.aggregationTemporality != null && Object.hasOwnProperty.call(I, "aggregationTemporality")) {
                W.uint32(16).int32(I.aggregationTemporality);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.Histogram();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.dataPoints || !X.dataPoints.length) {
                        X.dataPoints = [];
                      }
                      X.dataPoints.push(V1.opentelemetry.proto.metrics.v1.HistogramDataPoint.decode(I, I.uint32()));
                      break;
                    }
                  case 2:
                    {
                      X.aggregationTemporality = I.int32();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.dataPoints != null && I.hasOwnProperty("dataPoints")) {
                if (!Array.isArray(I.dataPoints)) {
                  return "dataPoints: array expected";
                }
                for (var W = 0; W < I.dataPoints.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.HistogramDataPoint.verify(I.dataPoints[W]);
                  if (J) {
                    return "dataPoints." + J;
                  }
                }
              }
              if (I.aggregationTemporality != null && I.hasOwnProperty("aggregationTemporality")) {
                switch (I.aggregationTemporality) {
                  default:
                    return "aggregationTemporality: enum value expected";
                  case 0:
                  case 1:
                  case 2:
                    break;
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.Histogram) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.Histogram();
              if (I.dataPoints) {
                if (!Array.isArray(I.dataPoints)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Histogram.dataPoints: array expected");
                }
                W.dataPoints = [];
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  if (typeof I.dataPoints[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.Histogram.dataPoints: object expected");
                  }
                  W.dataPoints[J] = V1.opentelemetry.proto.metrics.v1.HistogramDataPoint.fromObject(I.dataPoints[J]);
                }
              }
              switch (I.aggregationTemporality) {
                default:
                  if (typeof I.aggregationTemporality === "number") {
                    W.aggregationTemporality = I.aggregationTemporality;
                    break;
                  }
                  break;
                case "AGGREGATION_TEMPORALITY_UNSPECIFIED":
                case 0:
                  W.aggregationTemporality = 0;
                  break;
                case "AGGREGATION_TEMPORALITY_DELTA":
                case 1:
                  W.aggregationTemporality = 1;
                  break;
                case "AGGREGATION_TEMPORALITY_CUMULATIVE":
                case 2:
                  W.aggregationTemporality = 2;
                  break;
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.dataPoints = [];
              }
              if (W.defaults) {
                J.aggregationTemporality = W.enums === String ? "AGGREGATION_TEMPORALITY_UNSPECIFIED" : 0;
              }
              if (I.dataPoints && I.dataPoints.length) {
                J.dataPoints = [];
                for (var X = 0; X < I.dataPoints.length; ++X) {
                  J.dataPoints[X] = V1.opentelemetry.proto.metrics.v1.HistogramDataPoint.toObject(I.dataPoints[X], W);
                }
              }
              if (I.aggregationTemporality != null && I.hasOwnProperty("aggregationTemporality")) {
                J.aggregationTemporality = W.enums === String ? V1.opentelemetry.proto.metrics.v1.AggregationTemporality[I.aggregationTemporality] === undefined ? I.aggregationTemporality : V1.opentelemetry.proto.metrics.v1.AggregationTemporality[I.aggregationTemporality] : I.aggregationTemporality;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.Histogram";
            };
            return G;
          }();
          Z.ExponentialHistogram = function () {
            function G(Y) {
              this.dataPoints = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.dataPoints = z1.emptyArray;
            G.prototype.aggregationTemporality = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.dataPoints != null && I.dataPoints.length) {
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.encode(I.dataPoints[J], W.uint32(10).fork()).ldelim();
                }
              }
              if (I.aggregationTemporality != null && Object.hasOwnProperty.call(I, "aggregationTemporality")) {
                W.uint32(16).int32(I.aggregationTemporality);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.ExponentialHistogram();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.dataPoints || !X.dataPoints.length) {
                        X.dataPoints = [];
                      }
                      X.dataPoints.push(V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.decode(I, I.uint32()));
                      break;
                    }
                  case 2:
                    {
                      X.aggregationTemporality = I.int32();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.dataPoints != null && I.hasOwnProperty("dataPoints")) {
                if (!Array.isArray(I.dataPoints)) {
                  return "dataPoints: array expected";
                }
                for (var W = 0; W < I.dataPoints.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.verify(I.dataPoints[W]);
                  if (J) {
                    return "dataPoints." + J;
                  }
                }
              }
              if (I.aggregationTemporality != null && I.hasOwnProperty("aggregationTemporality")) {
                switch (I.aggregationTemporality) {
                  default:
                    return "aggregationTemporality: enum value expected";
                  case 0:
                  case 1:
                  case 2:
                    break;
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.ExponentialHistogram) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.ExponentialHistogram();
              if (I.dataPoints) {
                if (!Array.isArray(I.dataPoints)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogram.dataPoints: array expected");
                }
                W.dataPoints = [];
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  if (typeof I.dataPoints[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogram.dataPoints: object expected");
                  }
                  W.dataPoints[J] = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.fromObject(I.dataPoints[J]);
                }
              }
              switch (I.aggregationTemporality) {
                default:
                  if (typeof I.aggregationTemporality === "number") {
                    W.aggregationTemporality = I.aggregationTemporality;
                    break;
                  }
                  break;
                case "AGGREGATION_TEMPORALITY_UNSPECIFIED":
                case 0:
                  W.aggregationTemporality = 0;
                  break;
                case "AGGREGATION_TEMPORALITY_DELTA":
                case 1:
                  W.aggregationTemporality = 1;
                  break;
                case "AGGREGATION_TEMPORALITY_CUMULATIVE":
                case 2:
                  W.aggregationTemporality = 2;
                  break;
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.dataPoints = [];
              }
              if (W.defaults) {
                J.aggregationTemporality = W.enums === String ? "AGGREGATION_TEMPORALITY_UNSPECIFIED" : 0;
              }
              if (I.dataPoints && I.dataPoints.length) {
                J.dataPoints = [];
                for (var X = 0; X < I.dataPoints.length; ++X) {
                  J.dataPoints[X] = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.toObject(I.dataPoints[X], W);
                }
              }
              if (I.aggregationTemporality != null && I.hasOwnProperty("aggregationTemporality")) {
                J.aggregationTemporality = W.enums === String ? V1.opentelemetry.proto.metrics.v1.AggregationTemporality[I.aggregationTemporality] === undefined ? I.aggregationTemporality : V1.opentelemetry.proto.metrics.v1.AggregationTemporality[I.aggregationTemporality] : I.aggregationTemporality;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.ExponentialHistogram";
            };
            return G;
          }();
          Z.Summary = function () {
            function G(Y) {
              this.dataPoints = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.dataPoints = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.dataPoints != null && I.dataPoints.length) {
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.encode(I.dataPoints[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.Summary();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.dataPoints || !X.dataPoints.length) {
                        X.dataPoints = [];
                      }
                      X.dataPoints.push(V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.dataPoints != null && I.hasOwnProperty("dataPoints")) {
                if (!Array.isArray(I.dataPoints)) {
                  return "dataPoints: array expected";
                }
                for (var W = 0; W < I.dataPoints.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.verify(I.dataPoints[W]);
                  if (J) {
                    return "dataPoints." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.Summary) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.Summary();
              if (I.dataPoints) {
                if (!Array.isArray(I.dataPoints)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Summary.dataPoints: array expected");
                }
                W.dataPoints = [];
                for (var J = 0; J < I.dataPoints.length; ++J) {
                  if (typeof I.dataPoints[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.Summary.dataPoints: object expected");
                  }
                  W.dataPoints[J] = V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.fromObject(I.dataPoints[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.dataPoints = [];
              }
              if (I.dataPoints && I.dataPoints.length) {
                J.dataPoints = [];
                for (var X = 0; X < I.dataPoints.length; ++X) {
                  J.dataPoints[X] = V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.toObject(I.dataPoints[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.Summary";
            };
            return G;
          }();
          Z.AggregationTemporality = function () {
            var G = {};
            var Y = Object.create(G);
            Y[G[0] = "AGGREGATION_TEMPORALITY_UNSPECIFIED"] = 0;
            Y[G[1] = "AGGREGATION_TEMPORALITY_DELTA"] = 1;
            Y[G[2] = "AGGREGATION_TEMPORALITY_CUMULATIVE"] = 2;
            return Y;
          }();
          Z.DataPointFlags = function () {
            var G = {};
            var Y = Object.create(G);
            Y[G[0] = "DATA_POINT_FLAGS_DO_NOT_USE"] = 0;
            Y[G[1] = "DATA_POINT_FLAGS_NO_RECORDED_VALUE_MASK"] = 1;
            return Y;
          }();
          Z.NumberDataPoint = function () {
            function G(I) {
              this.attributes = [];
              this.exemplars = [];
              if (I) {
                for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                  if (I[W[J]] != null) {
                    this[W[J]] = I[W[J]];
                  }
                }
              }
            }
            G.prototype.attributes = z1.emptyArray;
            G.prototype.startTimeUnixNano = null;
            G.prototype.timeUnixNano = null;
            G.prototype.asDouble = null;
            G.prototype.asInt = null;
            G.prototype.exemplars = z1.emptyArray;
            G.prototype.flags = null;
            var Y;
            Object.defineProperty(G.prototype, "value", {
              get: z1.oneOfGetter(Y = ["asDouble", "asInt"]),
              set: z1.oneOfSetter(Y)
            });
            G.create = function I(W) {
              return new G(W);
            };
            G.encode = function I(W, J) {
              if (!J) {
                J = V4.create();
              }
              if (W.startTimeUnixNano != null && Object.hasOwnProperty.call(W, "startTimeUnixNano")) {
                J.uint32(17).fixed64(W.startTimeUnixNano);
              }
              if (W.timeUnixNano != null && Object.hasOwnProperty.call(W, "timeUnixNano")) {
                J.uint32(25).fixed64(W.timeUnixNano);
              }
              if (W.asDouble != null && Object.hasOwnProperty.call(W, "asDouble")) {
                J.uint32(33).double(W.asDouble);
              }
              if (W.exemplars != null && W.exemplars.length) {
                for (var X = 0; X < W.exemplars.length; ++X) {
                  V1.opentelemetry.proto.metrics.v1.Exemplar.encode(W.exemplars[X], J.uint32(42).fork()).ldelim();
                }
              }
              if (W.asInt != null && Object.hasOwnProperty.call(W, "asInt")) {
                J.uint32(49).sfixed64(W.asInt);
              }
              if (W.attributes != null && W.attributes.length) {
                for (var X = 0; X < W.attributes.length; ++X) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(W.attributes[X], J.uint32(58).fork()).ldelim();
                }
              }
              if (W.flags != null && Object.hasOwnProperty.call(W, "flags")) {
                J.uint32(64).uint32(W.flags);
              }
              return J;
            };
            G.encodeDelimited = function I(W, J) {
              return this.encode(W, J).ldelim();
            };
            G.decode = function I(W, J) {
              if (!(W instanceof m0)) {
                W = m0.create(W);
              }
              var X = J === undefined ? W.len : W.pos + J;
              var F = new V1.opentelemetry.proto.metrics.v1.NumberDataPoint();
              while (W.pos < X) {
                var V = W.uint32();
                switch (V >>> 3) {
                  case 7:
                    {
                      if (!F.attributes || !F.attributes.length) {
                        F.attributes = [];
                      }
                      F.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(W, W.uint32()));
                      break;
                    }
                  case 2:
                    {
                      F.startTimeUnixNano = W.fixed64();
                      break;
                    }
                  case 3:
                    {
                      F.timeUnixNano = W.fixed64();
                      break;
                    }
                  case 4:
                    {
                      F.asDouble = W.double();
                      break;
                    }
                  case 6:
                    {
                      F.asInt = W.sfixed64();
                      break;
                    }
                  case 5:
                    {
                      if (!F.exemplars || !F.exemplars.length) {
                        F.exemplars = [];
                      }
                      F.exemplars.push(V1.opentelemetry.proto.metrics.v1.Exemplar.decode(W, W.uint32()));
                      break;
                    }
                  case 8:
                    {
                      F.flags = W.uint32();
                      break;
                    }
                  default:
                    W.skipType(V & 7);
                    break;
                }
              }
              return F;
            };
            G.decodeDelimited = function I(W) {
              if (!(W instanceof m0)) {
                W = new m0(W);
              }
              return this.decode(W, W.uint32());
            };
            G.verify = function I(W) {
              if (typeof W !== "object" || W === null) {
                return "object expected";
              }
              var J = {};
              if (W.attributes != null && W.hasOwnProperty("attributes")) {
                if (!Array.isArray(W.attributes)) {
                  return "attributes: array expected";
                }
                for (var X = 0; X < W.attributes.length; ++X) {
                  var F = V1.opentelemetry.proto.common.v1.KeyValue.verify(W.attributes[X]);
                  if (F) {
                    return "attributes." + F;
                  }
                }
              }
              if (W.startTimeUnixNano != null && W.hasOwnProperty("startTimeUnixNano")) {
                if (!z1.isInteger(W.startTimeUnixNano) && (!W.startTimeUnixNano || !z1.isInteger(W.startTimeUnixNano.low) || !z1.isInteger(W.startTimeUnixNano.high))) {
                  return "startTimeUnixNano: integer|Long expected";
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (!z1.isInteger(W.timeUnixNano) && (!W.timeUnixNano || !z1.isInteger(W.timeUnixNano.low) || !z1.isInteger(W.timeUnixNano.high))) {
                  return "timeUnixNano: integer|Long expected";
                }
              }
              if (W.asDouble != null && W.hasOwnProperty("asDouble")) {
                J.value = 1;
                if (typeof W.asDouble !== "number") {
                  return "asDouble: number expected";
                }
              }
              if (W.asInt != null && W.hasOwnProperty("asInt")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                if (!z1.isInteger(W.asInt) && (!W.asInt || !z1.isInteger(W.asInt.low) || !z1.isInteger(W.asInt.high))) {
                  return "asInt: integer|Long expected";
                }
              }
              if (W.exemplars != null && W.hasOwnProperty("exemplars")) {
                if (!Array.isArray(W.exemplars)) {
                  return "exemplars: array expected";
                }
                for (var X = 0; X < W.exemplars.length; ++X) {
                  var F = V1.opentelemetry.proto.metrics.v1.Exemplar.verify(W.exemplars[X]);
                  if (F) {
                    return "exemplars." + F;
                  }
                }
              }
              if (W.flags != null && W.hasOwnProperty("flags")) {
                if (!z1.isInteger(W.flags)) {
                  return "flags: integer expected";
                }
              }
              return null;
            };
            G.fromObject = function I(W) {
              if (W instanceof V1.opentelemetry.proto.metrics.v1.NumberDataPoint) {
                return W;
              }
              var J = new V1.opentelemetry.proto.metrics.v1.NumberDataPoint();
              if (W.attributes) {
                if (!Array.isArray(W.attributes)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.NumberDataPoint.attributes: array expected");
                }
                J.attributes = [];
                for (var X = 0; X < W.attributes.length; ++X) {
                  if (typeof W.attributes[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.NumberDataPoint.attributes: object expected");
                  }
                  J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(W.attributes[X]);
                }
              }
              if (W.startTimeUnixNano != null) {
                if (z1.Long) {
                  (J.startTimeUnixNano = z1.Long.fromValue(W.startTimeUnixNano)).unsigned = false;
                } else if (typeof W.startTimeUnixNano === "string") {
                  J.startTimeUnixNano = parseInt(W.startTimeUnixNano, 10);
                } else if (typeof W.startTimeUnixNano === "number") {
                  J.startTimeUnixNano = W.startTimeUnixNano;
                } else if (typeof W.startTimeUnixNano === "object") {
                  J.startTimeUnixNano = new z1.LongBits(W.startTimeUnixNano.low >>> 0, W.startTimeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.timeUnixNano != null) {
                if (z1.Long) {
                  (J.timeUnixNano = z1.Long.fromValue(W.timeUnixNano)).unsigned = false;
                } else if (typeof W.timeUnixNano === "string") {
                  J.timeUnixNano = parseInt(W.timeUnixNano, 10);
                } else if (typeof W.timeUnixNano === "number") {
                  J.timeUnixNano = W.timeUnixNano;
                } else if (typeof W.timeUnixNano === "object") {
                  J.timeUnixNano = new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.asDouble != null) {
                J.asDouble = Number(W.asDouble);
              }
              if (W.asInt != null) {
                if (z1.Long) {
                  (J.asInt = z1.Long.fromValue(W.asInt)).unsigned = false;
                } else if (typeof W.asInt === "string") {
                  J.asInt = parseInt(W.asInt, 10);
                } else if (typeof W.asInt === "number") {
                  J.asInt = W.asInt;
                } else if (typeof W.asInt === "object") {
                  J.asInt = new z1.LongBits(W.asInt.low >>> 0, W.asInt.high >>> 0).toNumber();
                }
              }
              if (W.exemplars) {
                if (!Array.isArray(W.exemplars)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.NumberDataPoint.exemplars: array expected");
                }
                J.exemplars = [];
                for (var X = 0; X < W.exemplars.length; ++X) {
                  if (typeof W.exemplars[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.NumberDataPoint.exemplars: object expected");
                  }
                  J.exemplars[X] = V1.opentelemetry.proto.metrics.v1.Exemplar.fromObject(W.exemplars[X]);
                }
              }
              if (W.flags != null) {
                J.flags = W.flags >>> 0;
              }
              return J;
            };
            G.toObject = function I(W, J) {
              if (!J) {
                J = {};
              }
              var X = {};
              if (J.arrays || J.defaults) {
                X.exemplars = [];
                X.attributes = [];
              }
              if (J.defaults) {
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.startTimeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.startTimeUnixNano = J.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.timeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.timeUnixNano = J.longs === String ? "0" : 0;
                }
                X.flags = 0;
              }
              if (W.startTimeUnixNano != null && W.hasOwnProperty("startTimeUnixNano")) {
                if (typeof W.startTimeUnixNano === "number") {
                  X.startTimeUnixNano = J.longs === String ? String(W.startTimeUnixNano) : W.startTimeUnixNano;
                } else {
                  X.startTimeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.startTimeUnixNano) : J.longs === Number ? new z1.LongBits(W.startTimeUnixNano.low >>> 0, W.startTimeUnixNano.high >>> 0).toNumber() : W.startTimeUnixNano;
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (typeof W.timeUnixNano === "number") {
                  X.timeUnixNano = J.longs === String ? String(W.timeUnixNano) : W.timeUnixNano;
                } else {
                  X.timeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.timeUnixNano) : J.longs === Number ? new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber() : W.timeUnixNano;
                }
              }
              if (W.asDouble != null && W.hasOwnProperty("asDouble")) {
                X.asDouble = J.json && !isFinite(W.asDouble) ? String(W.asDouble) : W.asDouble;
                if (J.oneofs) {
                  X.value = "asDouble";
                }
              }
              if (W.exemplars && W.exemplars.length) {
                X.exemplars = [];
                for (var V = 0; V < W.exemplars.length; ++V) {
                  X.exemplars[V] = V1.opentelemetry.proto.metrics.v1.Exemplar.toObject(W.exemplars[V], J);
                }
              }
              if (W.asInt != null && W.hasOwnProperty("asInt")) {
                if (typeof W.asInt === "number") {
                  X.asInt = J.longs === String ? String(W.asInt) : W.asInt;
                } else {
                  X.asInt = J.longs === String ? z1.Long.prototype.toString.call(W.asInt) : J.longs === Number ? new z1.LongBits(W.asInt.low >>> 0, W.asInt.high >>> 0).toNumber() : W.asInt;
                }
                if (J.oneofs) {
                  X.value = "asInt";
                }
              }
              if (W.attributes && W.attributes.length) {
                X.attributes = [];
                for (var V = 0; V < W.attributes.length; ++V) {
                  X.attributes[V] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(W.attributes[V], J);
                }
              }
              if (W.flags != null && W.hasOwnProperty("flags")) {
                X.flags = W.flags;
              }
              return X;
            };
            G.prototype.toJSON = function I() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function I(W = "type.googleapis.com") {
              return W + "/opentelemetry.proto.metrics.v1.NumberDataPoint";
            };
            return G;
          }();
          Z.HistogramDataPoint = function () {
            function G(I) {
              this.attributes = [];
              this.bucketCounts = [];
              this.explicitBounds = [];
              this.exemplars = [];
              if (I) {
                for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                  if (I[W[J]] != null) {
                    this[W[J]] = I[W[J]];
                  }
                }
              }
            }
            G.prototype.attributes = z1.emptyArray;
            G.prototype.startTimeUnixNano = null;
            G.prototype.timeUnixNano = null;
            G.prototype.count = null;
            G.prototype.sum = null;
            G.prototype.bucketCounts = z1.emptyArray;
            G.prototype.explicitBounds = z1.emptyArray;
            G.prototype.exemplars = z1.emptyArray;
            G.prototype.flags = null;
            G.prototype.min = null;
            G.prototype.max = null;
            var Y;
            Object.defineProperty(G.prototype, "_sum", {
              get: z1.oneOfGetter(Y = ["sum"]),
              set: z1.oneOfSetter(Y)
            });
            Object.defineProperty(G.prototype, "_min", {
              get: z1.oneOfGetter(Y = ["min"]),
              set: z1.oneOfSetter(Y)
            });
            Object.defineProperty(G.prototype, "_max", {
              get: z1.oneOfGetter(Y = ["max"]),
              set: z1.oneOfSetter(Y)
            });
            G.create = function I(W) {
              return new G(W);
            };
            G.encode = function I(W, J) {
              if (!J) {
                J = V4.create();
              }
              if (W.startTimeUnixNano != null && Object.hasOwnProperty.call(W, "startTimeUnixNano")) {
                J.uint32(17).fixed64(W.startTimeUnixNano);
              }
              if (W.timeUnixNano != null && Object.hasOwnProperty.call(W, "timeUnixNano")) {
                J.uint32(25).fixed64(W.timeUnixNano);
              }
              if (W.count != null && Object.hasOwnProperty.call(W, "count")) {
                J.uint32(33).fixed64(W.count);
              }
              if (W.sum != null && Object.hasOwnProperty.call(W, "sum")) {
                J.uint32(41).double(W.sum);
              }
              if (W.bucketCounts != null && W.bucketCounts.length) {
                J.uint32(50).fork();
                for (var X = 0; X < W.bucketCounts.length; ++X) {
                  J.fixed64(W.bucketCounts[X]);
                }
                J.ldelim();
              }
              if (W.explicitBounds != null && W.explicitBounds.length) {
                J.uint32(58).fork();
                for (var X = 0; X < W.explicitBounds.length; ++X) {
                  J.double(W.explicitBounds[X]);
                }
                J.ldelim();
              }
              if (W.exemplars != null && W.exemplars.length) {
                for (var X = 0; X < W.exemplars.length; ++X) {
                  V1.opentelemetry.proto.metrics.v1.Exemplar.encode(W.exemplars[X], J.uint32(66).fork()).ldelim();
                }
              }
              if (W.attributes != null && W.attributes.length) {
                for (var X = 0; X < W.attributes.length; ++X) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(W.attributes[X], J.uint32(74).fork()).ldelim();
                }
              }
              if (W.flags != null && Object.hasOwnProperty.call(W, "flags")) {
                J.uint32(80).uint32(W.flags);
              }
              if (W.min != null && Object.hasOwnProperty.call(W, "min")) {
                J.uint32(89).double(W.min);
              }
              if (W.max != null && Object.hasOwnProperty.call(W, "max")) {
                J.uint32(97).double(W.max);
              }
              return J;
            };
            G.encodeDelimited = function I(W, J) {
              return this.encode(W, J).ldelim();
            };
            G.decode = function I(W, J) {
              if (!(W instanceof m0)) {
                W = m0.create(W);
              }
              var X = J === undefined ? W.len : W.pos + J;
              var F = new V1.opentelemetry.proto.metrics.v1.HistogramDataPoint();
              while (W.pos < X) {
                var V = W.uint32();
                switch (V >>> 3) {
                  case 9:
                    {
                      if (!F.attributes || !F.attributes.length) {
                        F.attributes = [];
                      }
                      F.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(W, W.uint32()));
                      break;
                    }
                  case 2:
                    {
                      F.startTimeUnixNano = W.fixed64();
                      break;
                    }
                  case 3:
                    {
                      F.timeUnixNano = W.fixed64();
                      break;
                    }
                  case 4:
                    {
                      F.count = W.fixed64();
                      break;
                    }
                  case 5:
                    {
                      F.sum = W.double();
                      break;
                    }
                  case 6:
                    {
                      if (!F.bucketCounts || !F.bucketCounts.length) {
                        F.bucketCounts = [];
                      }
                      if ((V & 7) === 2) {
                        var K = W.uint32() + W.pos;
                        while (W.pos < K) {
                          F.bucketCounts.push(W.fixed64());
                        }
                      } else {
                        F.bucketCounts.push(W.fixed64());
                      }
                      break;
                    }
                  case 7:
                    {
                      if (!F.explicitBounds || !F.explicitBounds.length) {
                        F.explicitBounds = [];
                      }
                      if ((V & 7) === 2) {
                        var K = W.uint32() + W.pos;
                        while (W.pos < K) {
                          F.explicitBounds.push(W.double());
                        }
                      } else {
                        F.explicitBounds.push(W.double());
                      }
                      break;
                    }
                  case 8:
                    {
                      if (!F.exemplars || !F.exemplars.length) {
                        F.exemplars = [];
                      }
                      F.exemplars.push(V1.opentelemetry.proto.metrics.v1.Exemplar.decode(W, W.uint32()));
                      break;
                    }
                  case 10:
                    {
                      F.flags = W.uint32();
                      break;
                    }
                  case 11:
                    {
                      F.min = W.double();
                      break;
                    }
                  case 12:
                    {
                      F.max = W.double();
                      break;
                    }
                  default:
                    W.skipType(V & 7);
                    break;
                }
              }
              return F;
            };
            G.decodeDelimited = function I(W) {
              if (!(W instanceof m0)) {
                W = new m0(W);
              }
              return this.decode(W, W.uint32());
            };
            G.verify = function I(W) {
              if (typeof W !== "object" || W === null) {
                return "object expected";
              }
              var J = {};
              if (W.attributes != null && W.hasOwnProperty("attributes")) {
                if (!Array.isArray(W.attributes)) {
                  return "attributes: array expected";
                }
                for (var X = 0; X < W.attributes.length; ++X) {
                  var F = V1.opentelemetry.proto.common.v1.KeyValue.verify(W.attributes[X]);
                  if (F) {
                    return "attributes." + F;
                  }
                }
              }
              if (W.startTimeUnixNano != null && W.hasOwnProperty("startTimeUnixNano")) {
                if (!z1.isInteger(W.startTimeUnixNano) && (!W.startTimeUnixNano || !z1.isInteger(W.startTimeUnixNano.low) || !z1.isInteger(W.startTimeUnixNano.high))) {
                  return "startTimeUnixNano: integer|Long expected";
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (!z1.isInteger(W.timeUnixNano) && (!W.timeUnixNano || !z1.isInteger(W.timeUnixNano.low) || !z1.isInteger(W.timeUnixNano.high))) {
                  return "timeUnixNano: integer|Long expected";
                }
              }
              if (W.count != null && W.hasOwnProperty("count")) {
                if (!z1.isInteger(W.count) && (!W.count || !z1.isInteger(W.count.low) || !z1.isInteger(W.count.high))) {
                  return "count: integer|Long expected";
                }
              }
              if (W.sum != null && W.hasOwnProperty("sum")) {
                J._sum = 1;
                if (typeof W.sum !== "number") {
                  return "sum: number expected";
                }
              }
              if (W.bucketCounts != null && W.hasOwnProperty("bucketCounts")) {
                if (!Array.isArray(W.bucketCounts)) {
                  return "bucketCounts: array expected";
                }
                for (var X = 0; X < W.bucketCounts.length; ++X) {
                  if (!z1.isInteger(W.bucketCounts[X]) && (!W.bucketCounts[X] || !z1.isInteger(W.bucketCounts[X].low) || !z1.isInteger(W.bucketCounts[X].high))) {
                    return "bucketCounts: integer|Long[] expected";
                  }
                }
              }
              if (W.explicitBounds != null && W.hasOwnProperty("explicitBounds")) {
                if (!Array.isArray(W.explicitBounds)) {
                  return "explicitBounds: array expected";
                }
                for (var X = 0; X < W.explicitBounds.length; ++X) {
                  if (typeof W.explicitBounds[X] !== "number") {
                    return "explicitBounds: number[] expected";
                  }
                }
              }
              if (W.exemplars != null && W.hasOwnProperty("exemplars")) {
                if (!Array.isArray(W.exemplars)) {
                  return "exemplars: array expected";
                }
                for (var X = 0; X < W.exemplars.length; ++X) {
                  var F = V1.opentelemetry.proto.metrics.v1.Exemplar.verify(W.exemplars[X]);
                  if (F) {
                    return "exemplars." + F;
                  }
                }
              }
              if (W.flags != null && W.hasOwnProperty("flags")) {
                if (!z1.isInteger(W.flags)) {
                  return "flags: integer expected";
                }
              }
              if (W.min != null && W.hasOwnProperty("min")) {
                J._min = 1;
                if (typeof W.min !== "number") {
                  return "min: number expected";
                }
              }
              if (W.max != null && W.hasOwnProperty("max")) {
                J._max = 1;
                if (typeof W.max !== "number") {
                  return "max: number expected";
                }
              }
              return null;
            };
            G.fromObject = function I(W) {
              if (W instanceof V1.opentelemetry.proto.metrics.v1.HistogramDataPoint) {
                return W;
              }
              var J = new V1.opentelemetry.proto.metrics.v1.HistogramDataPoint();
              if (W.attributes) {
                if (!Array.isArray(W.attributes)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.HistogramDataPoint.attributes: array expected");
                }
                J.attributes = [];
                for (var X = 0; X < W.attributes.length; ++X) {
                  if (typeof W.attributes[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.HistogramDataPoint.attributes: object expected");
                  }
                  J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(W.attributes[X]);
                }
              }
              if (W.startTimeUnixNano != null) {
                if (z1.Long) {
                  (J.startTimeUnixNano = z1.Long.fromValue(W.startTimeUnixNano)).unsigned = false;
                } else if (typeof W.startTimeUnixNano === "string") {
                  J.startTimeUnixNano = parseInt(W.startTimeUnixNano, 10);
                } else if (typeof W.startTimeUnixNano === "number") {
                  J.startTimeUnixNano = W.startTimeUnixNano;
                } else if (typeof W.startTimeUnixNano === "object") {
                  J.startTimeUnixNano = new z1.LongBits(W.startTimeUnixNano.low >>> 0, W.startTimeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.timeUnixNano != null) {
                if (z1.Long) {
                  (J.timeUnixNano = z1.Long.fromValue(W.timeUnixNano)).unsigned = false;
                } else if (typeof W.timeUnixNano === "string") {
                  J.timeUnixNano = parseInt(W.timeUnixNano, 10);
                } else if (typeof W.timeUnixNano === "number") {
                  J.timeUnixNano = W.timeUnixNano;
                } else if (typeof W.timeUnixNano === "object") {
                  J.timeUnixNano = new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.count != null) {
                if (z1.Long) {
                  (J.count = z1.Long.fromValue(W.count)).unsigned = false;
                } else if (typeof W.count === "string") {
                  J.count = parseInt(W.count, 10);
                } else if (typeof W.count === "number") {
                  J.count = W.count;
                } else if (typeof W.count === "object") {
                  J.count = new z1.LongBits(W.count.low >>> 0, W.count.high >>> 0).toNumber();
                }
              }
              if (W.sum != null) {
                J.sum = Number(W.sum);
              }
              if (W.bucketCounts) {
                if (!Array.isArray(W.bucketCounts)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.HistogramDataPoint.bucketCounts: array expected");
                }
                J.bucketCounts = [];
                for (var X = 0; X < W.bucketCounts.length; ++X) {
                  if (z1.Long) {
                    (J.bucketCounts[X] = z1.Long.fromValue(W.bucketCounts[X])).unsigned = false;
                  } else if (typeof W.bucketCounts[X] === "string") {
                    J.bucketCounts[X] = parseInt(W.bucketCounts[X], 10);
                  } else if (typeof W.bucketCounts[X] === "number") {
                    J.bucketCounts[X] = W.bucketCounts[X];
                  } else if (typeof W.bucketCounts[X] === "object") {
                    J.bucketCounts[X] = new z1.LongBits(W.bucketCounts[X].low >>> 0, W.bucketCounts[X].high >>> 0).toNumber();
                  }
                }
              }
              if (W.explicitBounds) {
                if (!Array.isArray(W.explicitBounds)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.HistogramDataPoint.explicitBounds: array expected");
                }
                J.explicitBounds = [];
                for (var X = 0; X < W.explicitBounds.length; ++X) {
                  J.explicitBounds[X] = Number(W.explicitBounds[X]);
                }
              }
              if (W.exemplars) {
                if (!Array.isArray(W.exemplars)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.HistogramDataPoint.exemplars: array expected");
                }
                J.exemplars = [];
                for (var X = 0; X < W.exemplars.length; ++X) {
                  if (typeof W.exemplars[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.HistogramDataPoint.exemplars: object expected");
                  }
                  J.exemplars[X] = V1.opentelemetry.proto.metrics.v1.Exemplar.fromObject(W.exemplars[X]);
                }
              }
              if (W.flags != null) {
                J.flags = W.flags >>> 0;
              }
              if (W.min != null) {
                J.min = Number(W.min);
              }
              if (W.max != null) {
                J.max = Number(W.max);
              }
              return J;
            };
            G.toObject = function I(W, J) {
              if (!J) {
                J = {};
              }
              var X = {};
              if (J.arrays || J.defaults) {
                X.bucketCounts = [];
                X.explicitBounds = [];
                X.exemplars = [];
                X.attributes = [];
              }
              if (J.defaults) {
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.startTimeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.startTimeUnixNano = J.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.timeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.timeUnixNano = J.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.count = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.count = J.longs === String ? "0" : 0;
                }
                X.flags = 0;
              }
              if (W.startTimeUnixNano != null && W.hasOwnProperty("startTimeUnixNano")) {
                if (typeof W.startTimeUnixNano === "number") {
                  X.startTimeUnixNano = J.longs === String ? String(W.startTimeUnixNano) : W.startTimeUnixNano;
                } else {
                  X.startTimeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.startTimeUnixNano) : J.longs === Number ? new z1.LongBits(W.startTimeUnixNano.low >>> 0, W.startTimeUnixNano.high >>> 0).toNumber() : W.startTimeUnixNano;
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (typeof W.timeUnixNano === "number") {
                  X.timeUnixNano = J.longs === String ? String(W.timeUnixNano) : W.timeUnixNano;
                } else {
                  X.timeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.timeUnixNano) : J.longs === Number ? new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber() : W.timeUnixNano;
                }
              }
              if (W.count != null && W.hasOwnProperty("count")) {
                if (typeof W.count === "number") {
                  X.count = J.longs === String ? String(W.count) : W.count;
                } else {
                  X.count = J.longs === String ? z1.Long.prototype.toString.call(W.count) : J.longs === Number ? new z1.LongBits(W.count.low >>> 0, W.count.high >>> 0).toNumber() : W.count;
                }
              }
              if (W.sum != null && W.hasOwnProperty("sum")) {
                X.sum = J.json && !isFinite(W.sum) ? String(W.sum) : W.sum;
                if (J.oneofs) {
                  X._sum = "sum";
                }
              }
              if (W.bucketCounts && W.bucketCounts.length) {
                X.bucketCounts = [];
                for (var V = 0; V < W.bucketCounts.length; ++V) {
                  if (typeof W.bucketCounts[V] === "number") {
                    X.bucketCounts[V] = J.longs === String ? String(W.bucketCounts[V]) : W.bucketCounts[V];
                  } else {
                    X.bucketCounts[V] = J.longs === String ? z1.Long.prototype.toString.call(W.bucketCounts[V]) : J.longs === Number ? new z1.LongBits(W.bucketCounts[V].low >>> 0, W.bucketCounts[V].high >>> 0).toNumber() : W.bucketCounts[V];
                  }
                }
              }
              if (W.explicitBounds && W.explicitBounds.length) {
                X.explicitBounds = [];
                for (var V = 0; V < W.explicitBounds.length; ++V) {
                  X.explicitBounds[V] = J.json && !isFinite(W.explicitBounds[V]) ? String(W.explicitBounds[V]) : W.explicitBounds[V];
                }
              }
              if (W.exemplars && W.exemplars.length) {
                X.exemplars = [];
                for (var V = 0; V < W.exemplars.length; ++V) {
                  X.exemplars[V] = V1.opentelemetry.proto.metrics.v1.Exemplar.toObject(W.exemplars[V], J);
                }
              }
              if (W.attributes && W.attributes.length) {
                X.attributes = [];
                for (var V = 0; V < W.attributes.length; ++V) {
                  X.attributes[V] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(W.attributes[V], J);
                }
              }
              if (W.flags != null && W.hasOwnProperty("flags")) {
                X.flags = W.flags;
              }
              if (W.min != null && W.hasOwnProperty("min")) {
                X.min = J.json && !isFinite(W.min) ? String(W.min) : W.min;
                if (J.oneofs) {
                  X._min = "min";
                }
              }
              if (W.max != null && W.hasOwnProperty("max")) {
                X.max = J.json && !isFinite(W.max) ? String(W.max) : W.max;
                if (J.oneofs) {
                  X._max = "max";
                }
              }
              return X;
            };
            G.prototype.toJSON = function I() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function I(W = "type.googleapis.com") {
              return W + "/opentelemetry.proto.metrics.v1.HistogramDataPoint";
            };
            return G;
          }();
          Z.ExponentialHistogramDataPoint = function () {
            function G(I) {
              this.attributes = [];
              this.exemplars = [];
              if (I) {
                for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                  if (I[W[J]] != null) {
                    this[W[J]] = I[W[J]];
                  }
                }
              }
            }
            G.prototype.attributes = z1.emptyArray;
            G.prototype.startTimeUnixNano = null;
            G.prototype.timeUnixNano = null;
            G.prototype.count = null;
            G.prototype.sum = null;
            G.prototype.scale = null;
            G.prototype.zeroCount = null;
            G.prototype.positive = null;
            G.prototype.negative = null;
            G.prototype.flags = null;
            G.prototype.exemplars = z1.emptyArray;
            G.prototype.min = null;
            G.prototype.max = null;
            G.prototype.zeroThreshold = null;
            var Y;
            Object.defineProperty(G.prototype, "_sum", {
              get: z1.oneOfGetter(Y = ["sum"]),
              set: z1.oneOfSetter(Y)
            });
            Object.defineProperty(G.prototype, "_min", {
              get: z1.oneOfGetter(Y = ["min"]),
              set: z1.oneOfSetter(Y)
            });
            Object.defineProperty(G.prototype, "_max", {
              get: z1.oneOfGetter(Y = ["max"]),
              set: z1.oneOfSetter(Y)
            });
            G.create = function I(W) {
              return new G(W);
            };
            G.encode = function I(W, J) {
              if (!J) {
                J = V4.create();
              }
              if (W.attributes != null && W.attributes.length) {
                for (var X = 0; X < W.attributes.length; ++X) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(W.attributes[X], J.uint32(10).fork()).ldelim();
                }
              }
              if (W.startTimeUnixNano != null && Object.hasOwnProperty.call(W, "startTimeUnixNano")) {
                J.uint32(17).fixed64(W.startTimeUnixNano);
              }
              if (W.timeUnixNano != null && Object.hasOwnProperty.call(W, "timeUnixNano")) {
                J.uint32(25).fixed64(W.timeUnixNano);
              }
              if (W.count != null && Object.hasOwnProperty.call(W, "count")) {
                J.uint32(33).fixed64(W.count);
              }
              if (W.sum != null && Object.hasOwnProperty.call(W, "sum")) {
                J.uint32(41).double(W.sum);
              }
              if (W.scale != null && Object.hasOwnProperty.call(W, "scale")) {
                J.uint32(48).sint32(W.scale);
              }
              if (W.zeroCount != null && Object.hasOwnProperty.call(W, "zeroCount")) {
                J.uint32(57).fixed64(W.zeroCount);
              }
              if (W.positive != null && Object.hasOwnProperty.call(W, "positive")) {
                V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.encode(W.positive, J.uint32(66).fork()).ldelim();
              }
              if (W.negative != null && Object.hasOwnProperty.call(W, "negative")) {
                V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.encode(W.negative, J.uint32(74).fork()).ldelim();
              }
              if (W.flags != null && Object.hasOwnProperty.call(W, "flags")) {
                J.uint32(80).uint32(W.flags);
              }
              if (W.exemplars != null && W.exemplars.length) {
                for (var X = 0; X < W.exemplars.length; ++X) {
                  V1.opentelemetry.proto.metrics.v1.Exemplar.encode(W.exemplars[X], J.uint32(90).fork()).ldelim();
                }
              }
              if (W.min != null && Object.hasOwnProperty.call(W, "min")) {
                J.uint32(97).double(W.min);
              }
              if (W.max != null && Object.hasOwnProperty.call(W, "max")) {
                J.uint32(105).double(W.max);
              }
              if (W.zeroThreshold != null && Object.hasOwnProperty.call(W, "zeroThreshold")) {
                J.uint32(113).double(W.zeroThreshold);
              }
              return J;
            };
            G.encodeDelimited = function I(W, J) {
              return this.encode(W, J).ldelim();
            };
            G.decode = function I(W, J) {
              if (!(W instanceof m0)) {
                W = m0.create(W);
              }
              var X = J === undefined ? W.len : W.pos + J;
              var F = new V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint();
              while (W.pos < X) {
                var V = W.uint32();
                switch (V >>> 3) {
                  case 1:
                    {
                      if (!F.attributes || !F.attributes.length) {
                        F.attributes = [];
                      }
                      F.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(W, W.uint32()));
                      break;
                    }
                  case 2:
                    {
                      F.startTimeUnixNano = W.fixed64();
                      break;
                    }
                  case 3:
                    {
                      F.timeUnixNano = W.fixed64();
                      break;
                    }
                  case 4:
                    {
                      F.count = W.fixed64();
                      break;
                    }
                  case 5:
                    {
                      F.sum = W.double();
                      break;
                    }
                  case 6:
                    {
                      F.scale = W.sint32();
                      break;
                    }
                  case 7:
                    {
                      F.zeroCount = W.fixed64();
                      break;
                    }
                  case 8:
                    {
                      F.positive = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.decode(W, W.uint32());
                      break;
                    }
                  case 9:
                    {
                      F.negative = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.decode(W, W.uint32());
                      break;
                    }
                  case 10:
                    {
                      F.flags = W.uint32();
                      break;
                    }
                  case 11:
                    {
                      if (!F.exemplars || !F.exemplars.length) {
                        F.exemplars = [];
                      }
                      F.exemplars.push(V1.opentelemetry.proto.metrics.v1.Exemplar.decode(W, W.uint32()));
                      break;
                    }
                  case 12:
                    {
                      F.min = W.double();
                      break;
                    }
                  case 13:
                    {
                      F.max = W.double();
                      break;
                    }
                  case 14:
                    {
                      F.zeroThreshold = W.double();
                      break;
                    }
                  default:
                    W.skipType(V & 7);
                    break;
                }
              }
              return F;
            };
            G.decodeDelimited = function I(W) {
              if (!(W instanceof m0)) {
                W = new m0(W);
              }
              return this.decode(W, W.uint32());
            };
            G.verify = function I(W) {
              if (typeof W !== "object" || W === null) {
                return "object expected";
              }
              var J = {};
              if (W.attributes != null && W.hasOwnProperty("attributes")) {
                if (!Array.isArray(W.attributes)) {
                  return "attributes: array expected";
                }
                for (var X = 0; X < W.attributes.length; ++X) {
                  var F = V1.opentelemetry.proto.common.v1.KeyValue.verify(W.attributes[X]);
                  if (F) {
                    return "attributes." + F;
                  }
                }
              }
              if (W.startTimeUnixNano != null && W.hasOwnProperty("startTimeUnixNano")) {
                if (!z1.isInteger(W.startTimeUnixNano) && (!W.startTimeUnixNano || !z1.isInteger(W.startTimeUnixNano.low) || !z1.isInteger(W.startTimeUnixNano.high))) {
                  return "startTimeUnixNano: integer|Long expected";
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (!z1.isInteger(W.timeUnixNano) && (!W.timeUnixNano || !z1.isInteger(W.timeUnixNano.low) || !z1.isInteger(W.timeUnixNano.high))) {
                  return "timeUnixNano: integer|Long expected";
                }
              }
              if (W.count != null && W.hasOwnProperty("count")) {
                if (!z1.isInteger(W.count) && (!W.count || !z1.isInteger(W.count.low) || !z1.isInteger(W.count.high))) {
                  return "count: integer|Long expected";
                }
              }
              if (W.sum != null && W.hasOwnProperty("sum")) {
                J._sum = 1;
                if (typeof W.sum !== "number") {
                  return "sum: number expected";
                }
              }
              if (W.scale != null && W.hasOwnProperty("scale")) {
                if (!z1.isInteger(W.scale)) {
                  return "scale: integer expected";
                }
              }
              if (W.zeroCount != null && W.hasOwnProperty("zeroCount")) {
                if (!z1.isInteger(W.zeroCount) && (!W.zeroCount || !z1.isInteger(W.zeroCount.low) || !z1.isInteger(W.zeroCount.high))) {
                  return "zeroCount: integer|Long expected";
                }
              }
              if (W.positive != null && W.hasOwnProperty("positive")) {
                var F = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.verify(W.positive);
                if (F) {
                  return "positive." + F;
                }
              }
              if (W.negative != null && W.hasOwnProperty("negative")) {
                var F = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.verify(W.negative);
                if (F) {
                  return "negative." + F;
                }
              }
              if (W.flags != null && W.hasOwnProperty("flags")) {
                if (!z1.isInteger(W.flags)) {
                  return "flags: integer expected";
                }
              }
              if (W.exemplars != null && W.hasOwnProperty("exemplars")) {
                if (!Array.isArray(W.exemplars)) {
                  return "exemplars: array expected";
                }
                for (var X = 0; X < W.exemplars.length; ++X) {
                  var F = V1.opentelemetry.proto.metrics.v1.Exemplar.verify(W.exemplars[X]);
                  if (F) {
                    return "exemplars." + F;
                  }
                }
              }
              if (W.min != null && W.hasOwnProperty("min")) {
                J._min = 1;
                if (typeof W.min !== "number") {
                  return "min: number expected";
                }
              }
              if (W.max != null && W.hasOwnProperty("max")) {
                J._max = 1;
                if (typeof W.max !== "number") {
                  return "max: number expected";
                }
              }
              if (W.zeroThreshold != null && W.hasOwnProperty("zeroThreshold")) {
                if (typeof W.zeroThreshold !== "number") {
                  return "zeroThreshold: number expected";
                }
              }
              return null;
            };
            G.fromObject = function I(W) {
              if (W instanceof V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint) {
                return W;
              }
              var J = new V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint();
              if (W.attributes) {
                if (!Array.isArray(W.attributes)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.attributes: array expected");
                }
                J.attributes = [];
                for (var X = 0; X < W.attributes.length; ++X) {
                  if (typeof W.attributes[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.attributes: object expected");
                  }
                  J.attributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(W.attributes[X]);
                }
              }
              if (W.startTimeUnixNano != null) {
                if (z1.Long) {
                  (J.startTimeUnixNano = z1.Long.fromValue(W.startTimeUnixNano)).unsigned = false;
                } else if (typeof W.startTimeUnixNano === "string") {
                  J.startTimeUnixNano = parseInt(W.startTimeUnixNano, 10);
                } else if (typeof W.startTimeUnixNano === "number") {
                  J.startTimeUnixNano = W.startTimeUnixNano;
                } else if (typeof W.startTimeUnixNano === "object") {
                  J.startTimeUnixNano = new z1.LongBits(W.startTimeUnixNano.low >>> 0, W.startTimeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.timeUnixNano != null) {
                if (z1.Long) {
                  (J.timeUnixNano = z1.Long.fromValue(W.timeUnixNano)).unsigned = false;
                } else if (typeof W.timeUnixNano === "string") {
                  J.timeUnixNano = parseInt(W.timeUnixNano, 10);
                } else if (typeof W.timeUnixNano === "number") {
                  J.timeUnixNano = W.timeUnixNano;
                } else if (typeof W.timeUnixNano === "object") {
                  J.timeUnixNano = new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.count != null) {
                if (z1.Long) {
                  (J.count = z1.Long.fromValue(W.count)).unsigned = false;
                } else if (typeof W.count === "string") {
                  J.count = parseInt(W.count, 10);
                } else if (typeof W.count === "number") {
                  J.count = W.count;
                } else if (typeof W.count === "object") {
                  J.count = new z1.LongBits(W.count.low >>> 0, W.count.high >>> 0).toNumber();
                }
              }
              if (W.sum != null) {
                J.sum = Number(W.sum);
              }
              if (W.scale != null) {
                J.scale = W.scale | 0;
              }
              if (W.zeroCount != null) {
                if (z1.Long) {
                  (J.zeroCount = z1.Long.fromValue(W.zeroCount)).unsigned = false;
                } else if (typeof W.zeroCount === "string") {
                  J.zeroCount = parseInt(W.zeroCount, 10);
                } else if (typeof W.zeroCount === "number") {
                  J.zeroCount = W.zeroCount;
                } else if (typeof W.zeroCount === "object") {
                  J.zeroCount = new z1.LongBits(W.zeroCount.low >>> 0, W.zeroCount.high >>> 0).toNumber();
                }
              }
              if (W.positive != null) {
                if (typeof W.positive !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.positive: object expected");
                }
                J.positive = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.fromObject(W.positive);
              }
              if (W.negative != null) {
                if (typeof W.negative !== "object") {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.negative: object expected");
                }
                J.negative = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.fromObject(W.negative);
              }
              if (W.flags != null) {
                J.flags = W.flags >>> 0;
              }
              if (W.exemplars) {
                if (!Array.isArray(W.exemplars)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.exemplars: array expected");
                }
                J.exemplars = [];
                for (var X = 0; X < W.exemplars.length; ++X) {
                  if (typeof W.exemplars[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.exemplars: object expected");
                  }
                  J.exemplars[X] = V1.opentelemetry.proto.metrics.v1.Exemplar.fromObject(W.exemplars[X]);
                }
              }
              if (W.min != null) {
                J.min = Number(W.min);
              }
              if (W.max != null) {
                J.max = Number(W.max);
              }
              if (W.zeroThreshold != null) {
                J.zeroThreshold = Number(W.zeroThreshold);
              }
              return J;
            };
            G.toObject = function I(W, J) {
              if (!J) {
                J = {};
              }
              var X = {};
              if (J.arrays || J.defaults) {
                X.attributes = [];
                X.exemplars = [];
              }
              if (J.defaults) {
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.startTimeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.startTimeUnixNano = J.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.timeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.timeUnixNano = J.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.count = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.count = J.longs === String ? "0" : 0;
                }
                X.scale = 0;
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.zeroCount = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.zeroCount = J.longs === String ? "0" : 0;
                }
                X.positive = null;
                X.negative = null;
                X.flags = 0;
                X.zeroThreshold = 0;
              }
              if (W.attributes && W.attributes.length) {
                X.attributes = [];
                for (var V = 0; V < W.attributes.length; ++V) {
                  X.attributes[V] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(W.attributes[V], J);
                }
              }
              if (W.startTimeUnixNano != null && W.hasOwnProperty("startTimeUnixNano")) {
                if (typeof W.startTimeUnixNano === "number") {
                  X.startTimeUnixNano = J.longs === String ? String(W.startTimeUnixNano) : W.startTimeUnixNano;
                } else {
                  X.startTimeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.startTimeUnixNano) : J.longs === Number ? new z1.LongBits(W.startTimeUnixNano.low >>> 0, W.startTimeUnixNano.high >>> 0).toNumber() : W.startTimeUnixNano;
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (typeof W.timeUnixNano === "number") {
                  X.timeUnixNano = J.longs === String ? String(W.timeUnixNano) : W.timeUnixNano;
                } else {
                  X.timeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.timeUnixNano) : J.longs === Number ? new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber() : W.timeUnixNano;
                }
              }
              if (W.count != null && W.hasOwnProperty("count")) {
                if (typeof W.count === "number") {
                  X.count = J.longs === String ? String(W.count) : W.count;
                } else {
                  X.count = J.longs === String ? z1.Long.prototype.toString.call(W.count) : J.longs === Number ? new z1.LongBits(W.count.low >>> 0, W.count.high >>> 0).toNumber() : W.count;
                }
              }
              if (W.sum != null && W.hasOwnProperty("sum")) {
                X.sum = J.json && !isFinite(W.sum) ? String(W.sum) : W.sum;
                if (J.oneofs) {
                  X._sum = "sum";
                }
              }
              if (W.scale != null && W.hasOwnProperty("scale")) {
                X.scale = W.scale;
              }
              if (W.zeroCount != null && W.hasOwnProperty("zeroCount")) {
                if (typeof W.zeroCount === "number") {
                  X.zeroCount = J.longs === String ? String(W.zeroCount) : W.zeroCount;
                } else {
                  X.zeroCount = J.longs === String ? z1.Long.prototype.toString.call(W.zeroCount) : J.longs === Number ? new z1.LongBits(W.zeroCount.low >>> 0, W.zeroCount.high >>> 0).toNumber() : W.zeroCount;
                }
              }
              if (W.positive != null && W.hasOwnProperty("positive")) {
                X.positive = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.toObject(W.positive, J);
              }
              if (W.negative != null && W.hasOwnProperty("negative")) {
                X.negative = V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.toObject(W.negative, J);
              }
              if (W.flags != null && W.hasOwnProperty("flags")) {
                X.flags = W.flags;
              }
              if (W.exemplars && W.exemplars.length) {
                X.exemplars = [];
                for (var V = 0; V < W.exemplars.length; ++V) {
                  X.exemplars[V] = V1.opentelemetry.proto.metrics.v1.Exemplar.toObject(W.exemplars[V], J);
                }
              }
              if (W.min != null && W.hasOwnProperty("min")) {
                X.min = J.json && !isFinite(W.min) ? String(W.min) : W.min;
                if (J.oneofs) {
                  X._min = "min";
                }
              }
              if (W.max != null && W.hasOwnProperty("max")) {
                X.max = J.json && !isFinite(W.max) ? String(W.max) : W.max;
                if (J.oneofs) {
                  X._max = "max";
                }
              }
              if (W.zeroThreshold != null && W.hasOwnProperty("zeroThreshold")) {
                X.zeroThreshold = J.json && !isFinite(W.zeroThreshold) ? String(W.zeroThreshold) : W.zeroThreshold;
              }
              return X;
            };
            G.prototype.toJSON = function I() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function I(W = "type.googleapis.com") {
              return W + "/opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint";
            };
            G.Buckets = function () {
              function I(W) {
                this.bucketCounts = [];
                if (W) {
                  for (var J = Object.keys(W), X = 0; X < J.length; ++X) {
                    if (W[J[X]] != null) {
                      this[J[X]] = W[J[X]];
                    }
                  }
                }
              }
              I.prototype.offset = null;
              I.prototype.bucketCounts = z1.emptyArray;
              I.create = function W(J) {
                return new I(J);
              };
              I.encode = function W(J, X) {
                if (!X) {
                  X = V4.create();
                }
                if (J.offset != null && Object.hasOwnProperty.call(J, "offset")) {
                  X.uint32(8).sint32(J.offset);
                }
                if (J.bucketCounts != null && J.bucketCounts.length) {
                  X.uint32(18).fork();
                  for (var F = 0; F < J.bucketCounts.length; ++F) {
                    X.uint64(J.bucketCounts[F]);
                  }
                  X.ldelim();
                }
                return X;
              };
              I.encodeDelimited = function W(J, X) {
                return this.encode(J, X).ldelim();
              };
              I.decode = function W(J, X) {
                if (!(J instanceof m0)) {
                  J = m0.create(J);
                }
                var F = X === undefined ? J.len : J.pos + X;
                var V = new V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets();
                while (J.pos < F) {
                  var K = J.uint32();
                  switch (K >>> 3) {
                    case 1:
                      {
                        V.offset = J.sint32();
                        break;
                      }
                    case 2:
                      {
                        if (!V.bucketCounts || !V.bucketCounts.length) {
                          V.bucketCounts = [];
                        }
                        if ((K & 7) === 2) {
                          var H = J.uint32() + J.pos;
                          while (J.pos < H) {
                            V.bucketCounts.push(J.uint64());
                          }
                        } else {
                          V.bucketCounts.push(J.uint64());
                        }
                        break;
                      }
                    default:
                      J.skipType(K & 7);
                      break;
                  }
                }
                return V;
              };
              I.decodeDelimited = function W(J) {
                if (!(J instanceof m0)) {
                  J = new m0(J);
                }
                return this.decode(J, J.uint32());
              };
              I.verify = function W(J) {
                if (typeof J !== "object" || J === null) {
                  return "object expected";
                }
                if (J.offset != null && J.hasOwnProperty("offset")) {
                  if (!z1.isInteger(J.offset)) {
                    return "offset: integer expected";
                  }
                }
                if (J.bucketCounts != null && J.hasOwnProperty("bucketCounts")) {
                  if (!Array.isArray(J.bucketCounts)) {
                    return "bucketCounts: array expected";
                  }
                  for (var X = 0; X < J.bucketCounts.length; ++X) {
                    if (!z1.isInteger(J.bucketCounts[X]) && (!J.bucketCounts[X] || !z1.isInteger(J.bucketCounts[X].low) || !z1.isInteger(J.bucketCounts[X].high))) {
                      return "bucketCounts: integer|Long[] expected";
                    }
                  }
                }
                return null;
              };
              I.fromObject = function W(J) {
                if (J instanceof V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets) {
                  return J;
                }
                var X = new V1.opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets();
                if (J.offset != null) {
                  X.offset = J.offset | 0;
                }
                if (J.bucketCounts) {
                  if (!Array.isArray(J.bucketCounts)) {
                    throw TypeError(".opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets.bucketCounts: array expected");
                  }
                  X.bucketCounts = [];
                  for (var F = 0; F < J.bucketCounts.length; ++F) {
                    if (z1.Long) {
                      (X.bucketCounts[F] = z1.Long.fromValue(J.bucketCounts[F])).unsigned = true;
                    } else if (typeof J.bucketCounts[F] === "string") {
                      X.bucketCounts[F] = parseInt(J.bucketCounts[F], 10);
                    } else if (typeof J.bucketCounts[F] === "number") {
                      X.bucketCounts[F] = J.bucketCounts[F];
                    } else if (typeof J.bucketCounts[F] === "object") {
                      X.bucketCounts[F] = new z1.LongBits(J.bucketCounts[F].low >>> 0, J.bucketCounts[F].high >>> 0).toNumber(true);
                    }
                  }
                }
                return X;
              };
              I.toObject = function W(J, X) {
                if (!X) {
                  X = {};
                }
                var F = {};
                if (X.arrays || X.defaults) {
                  F.bucketCounts = [];
                }
                if (X.defaults) {
                  F.offset = 0;
                }
                if (J.offset != null && J.hasOwnProperty("offset")) {
                  F.offset = J.offset;
                }
                if (J.bucketCounts && J.bucketCounts.length) {
                  F.bucketCounts = [];
                  for (var V = 0; V < J.bucketCounts.length; ++V) {
                    if (typeof J.bucketCounts[V] === "number") {
                      F.bucketCounts[V] = X.longs === String ? String(J.bucketCounts[V]) : J.bucketCounts[V];
                    } else {
                      F.bucketCounts[V] = X.longs === String ? z1.Long.prototype.toString.call(J.bucketCounts[V]) : X.longs === Number ? new z1.LongBits(J.bucketCounts[V].low >>> 0, J.bucketCounts[V].high >>> 0).toNumber(true) : J.bucketCounts[V];
                    }
                  }
                }
                return F;
              };
              I.prototype.toJSON = function W() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              I.getTypeUrl = function W(J = "type.googleapis.com") {
                return J + "/opentelemetry.proto.metrics.v1.ExponentialHistogramDataPoint.Buckets";
              };
              return I;
            }();
            return G;
          }();
          Z.SummaryDataPoint = function () {
            function G(Y) {
              this.attributes = [];
              this.quantileValues = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.attributes = z1.emptyArray;
            G.prototype.startTimeUnixNano = null;
            G.prototype.timeUnixNano = null;
            G.prototype.count = null;
            G.prototype.sum = null;
            G.prototype.quantileValues = z1.emptyArray;
            G.prototype.flags = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.startTimeUnixNano != null && Object.hasOwnProperty.call(I, "startTimeUnixNano")) {
                W.uint32(17).fixed64(I.startTimeUnixNano);
              }
              if (I.timeUnixNano != null && Object.hasOwnProperty.call(I, "timeUnixNano")) {
                W.uint32(25).fixed64(I.timeUnixNano);
              }
              if (I.count != null && Object.hasOwnProperty.call(I, "count")) {
                W.uint32(33).fixed64(I.count);
              }
              if (I.sum != null && Object.hasOwnProperty.call(I, "sum")) {
                W.uint32(41).double(I.sum);
              }
              if (I.quantileValues != null && I.quantileValues.length) {
                for (var J = 0; J < I.quantileValues.length; ++J) {
                  V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile.encode(I.quantileValues[J], W.uint32(50).fork()).ldelim();
                }
              }
              if (I.attributes != null && I.attributes.length) {
                for (var J = 0; J < I.attributes.length; ++J) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(I.attributes[J], W.uint32(58).fork()).ldelim();
                }
              }
              if (I.flags != null && Object.hasOwnProperty.call(I, "flags")) {
                W.uint32(64).uint32(I.flags);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.metrics.v1.SummaryDataPoint();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 7:
                    {
                      if (!X.attributes || !X.attributes.length) {
                        X.attributes = [];
                      }
                      X.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(I, I.uint32()));
                      break;
                    }
                  case 2:
                    {
                      X.startTimeUnixNano = I.fixed64();
                      break;
                    }
                  case 3:
                    {
                      X.timeUnixNano = I.fixed64();
                      break;
                    }
                  case 4:
                    {
                      X.count = I.fixed64();
                      break;
                    }
                  case 5:
                    {
                      X.sum = I.double();
                      break;
                    }
                  case 6:
                    {
                      if (!X.quantileValues || !X.quantileValues.length) {
                        X.quantileValues = [];
                      }
                      X.quantileValues.push(V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile.decode(I, I.uint32()));
                      break;
                    }
                  case 8:
                    {
                      X.flags = I.uint32();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.attributes != null && I.hasOwnProperty("attributes")) {
                if (!Array.isArray(I.attributes)) {
                  return "attributes: array expected";
                }
                for (var W = 0; W < I.attributes.length; ++W) {
                  var J = V1.opentelemetry.proto.common.v1.KeyValue.verify(I.attributes[W]);
                  if (J) {
                    return "attributes." + J;
                  }
                }
              }
              if (I.startTimeUnixNano != null && I.hasOwnProperty("startTimeUnixNano")) {
                if (!z1.isInteger(I.startTimeUnixNano) && (!I.startTimeUnixNano || !z1.isInteger(I.startTimeUnixNano.low) || !z1.isInteger(I.startTimeUnixNano.high))) {
                  return "startTimeUnixNano: integer|Long expected";
                }
              }
              if (I.timeUnixNano != null && I.hasOwnProperty("timeUnixNano")) {
                if (!z1.isInteger(I.timeUnixNano) && (!I.timeUnixNano || !z1.isInteger(I.timeUnixNano.low) || !z1.isInteger(I.timeUnixNano.high))) {
                  return "timeUnixNano: integer|Long expected";
                }
              }
              if (I.count != null && I.hasOwnProperty("count")) {
                if (!z1.isInteger(I.count) && (!I.count || !z1.isInteger(I.count.low) || !z1.isInteger(I.count.high))) {
                  return "count: integer|Long expected";
                }
              }
              if (I.sum != null && I.hasOwnProperty("sum")) {
                if (typeof I.sum !== "number") {
                  return "sum: number expected";
                }
              }
              if (I.quantileValues != null && I.hasOwnProperty("quantileValues")) {
                if (!Array.isArray(I.quantileValues)) {
                  return "quantileValues: array expected";
                }
                for (var W = 0; W < I.quantileValues.length; ++W) {
                  var J = V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile.verify(I.quantileValues[W]);
                  if (J) {
                    return "quantileValues." + J;
                  }
                }
              }
              if (I.flags != null && I.hasOwnProperty("flags")) {
                if (!z1.isInteger(I.flags)) {
                  return "flags: integer expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.metrics.v1.SummaryDataPoint) {
                return I;
              }
              var W = new V1.opentelemetry.proto.metrics.v1.SummaryDataPoint();
              if (I.attributes) {
                if (!Array.isArray(I.attributes)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.SummaryDataPoint.attributes: array expected");
                }
                W.attributes = [];
                for (var J = 0; J < I.attributes.length; ++J) {
                  if (typeof I.attributes[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.SummaryDataPoint.attributes: object expected");
                  }
                  W.attributes[J] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(I.attributes[J]);
                }
              }
              if (I.startTimeUnixNano != null) {
                if (z1.Long) {
                  (W.startTimeUnixNano = z1.Long.fromValue(I.startTimeUnixNano)).unsigned = false;
                } else if (typeof I.startTimeUnixNano === "string") {
                  W.startTimeUnixNano = parseInt(I.startTimeUnixNano, 10);
                } else if (typeof I.startTimeUnixNano === "number") {
                  W.startTimeUnixNano = I.startTimeUnixNano;
                } else if (typeof I.startTimeUnixNano === "object") {
                  W.startTimeUnixNano = new z1.LongBits(I.startTimeUnixNano.low >>> 0, I.startTimeUnixNano.high >>> 0).toNumber();
                }
              }
              if (I.timeUnixNano != null) {
                if (z1.Long) {
                  (W.timeUnixNano = z1.Long.fromValue(I.timeUnixNano)).unsigned = false;
                } else if (typeof I.timeUnixNano === "string") {
                  W.timeUnixNano = parseInt(I.timeUnixNano, 10);
                } else if (typeof I.timeUnixNano === "number") {
                  W.timeUnixNano = I.timeUnixNano;
                } else if (typeof I.timeUnixNano === "object") {
                  W.timeUnixNano = new z1.LongBits(I.timeUnixNano.low >>> 0, I.timeUnixNano.high >>> 0).toNumber();
                }
              }
              if (I.count != null) {
                if (z1.Long) {
                  (W.count = z1.Long.fromValue(I.count)).unsigned = false;
                } else if (typeof I.count === "string") {
                  W.count = parseInt(I.count, 10);
                } else if (typeof I.count === "number") {
                  W.count = I.count;
                } else if (typeof I.count === "object") {
                  W.count = new z1.LongBits(I.count.low >>> 0, I.count.high >>> 0).toNumber();
                }
              }
              if (I.sum != null) {
                W.sum = Number(I.sum);
              }
              if (I.quantileValues) {
                if (!Array.isArray(I.quantileValues)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.SummaryDataPoint.quantileValues: array expected");
                }
                W.quantileValues = [];
                for (var J = 0; J < I.quantileValues.length; ++J) {
                  if (typeof I.quantileValues[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.SummaryDataPoint.quantileValues: object expected");
                  }
                  W.quantileValues[J] = V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile.fromObject(I.quantileValues[J]);
                }
              }
              if (I.flags != null) {
                W.flags = I.flags >>> 0;
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.quantileValues = [];
                J.attributes = [];
              }
              if (W.defaults) {
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.startTimeUnixNano = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.startTimeUnixNano = W.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.timeUnixNano = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.timeUnixNano = W.longs === String ? "0" : 0;
                }
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.count = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.count = W.longs === String ? "0" : 0;
                }
                J.sum = 0;
                J.flags = 0;
              }
              if (I.startTimeUnixNano != null && I.hasOwnProperty("startTimeUnixNano")) {
                if (typeof I.startTimeUnixNano === "number") {
                  J.startTimeUnixNano = W.longs === String ? String(I.startTimeUnixNano) : I.startTimeUnixNano;
                } else {
                  J.startTimeUnixNano = W.longs === String ? z1.Long.prototype.toString.call(I.startTimeUnixNano) : W.longs === Number ? new z1.LongBits(I.startTimeUnixNano.low >>> 0, I.startTimeUnixNano.high >>> 0).toNumber() : I.startTimeUnixNano;
                }
              }
              if (I.timeUnixNano != null && I.hasOwnProperty("timeUnixNano")) {
                if (typeof I.timeUnixNano === "number") {
                  J.timeUnixNano = W.longs === String ? String(I.timeUnixNano) : I.timeUnixNano;
                } else {
                  J.timeUnixNano = W.longs === String ? z1.Long.prototype.toString.call(I.timeUnixNano) : W.longs === Number ? new z1.LongBits(I.timeUnixNano.low >>> 0, I.timeUnixNano.high >>> 0).toNumber() : I.timeUnixNano;
                }
              }
              if (I.count != null && I.hasOwnProperty("count")) {
                if (typeof I.count === "number") {
                  J.count = W.longs === String ? String(I.count) : I.count;
                } else {
                  J.count = W.longs === String ? z1.Long.prototype.toString.call(I.count) : W.longs === Number ? new z1.LongBits(I.count.low >>> 0, I.count.high >>> 0).toNumber() : I.count;
                }
              }
              if (I.sum != null && I.hasOwnProperty("sum")) {
                J.sum = W.json && !isFinite(I.sum) ? String(I.sum) : I.sum;
              }
              if (I.quantileValues && I.quantileValues.length) {
                J.quantileValues = [];
                for (var F = 0; F < I.quantileValues.length; ++F) {
                  J.quantileValues[F] = V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile.toObject(I.quantileValues[F], W);
                }
              }
              if (I.attributes && I.attributes.length) {
                J.attributes = [];
                for (var F = 0; F < I.attributes.length; ++F) {
                  J.attributes[F] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(I.attributes[F], W);
                }
              }
              if (I.flags != null && I.hasOwnProperty("flags")) {
                J.flags = I.flags;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.metrics.v1.SummaryDataPoint";
            };
            G.ValueAtQuantile = function () {
              function Y(I) {
                if (I) {
                  for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                    if (I[W[J]] != null) {
                      this[W[J]] = I[W[J]];
                    }
                  }
                }
              }
              Y.prototype.quantile = null;
              Y.prototype.value = null;
              Y.create = function I(W) {
                return new Y(W);
              };
              Y.encode = function I(W, J) {
                if (!J) {
                  J = V4.create();
                }
                if (W.quantile != null && Object.hasOwnProperty.call(W, "quantile")) {
                  J.uint32(9).double(W.quantile);
                }
                if (W.value != null && Object.hasOwnProperty.call(W, "value")) {
                  J.uint32(17).double(W.value);
                }
                return J;
              };
              Y.encodeDelimited = function I(W, J) {
                return this.encode(W, J).ldelim();
              };
              Y.decode = function I(W, J) {
                if (!(W instanceof m0)) {
                  W = m0.create(W);
                }
                var X = J === undefined ? W.len : W.pos + J;
                var F = new V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile();
                while (W.pos < X) {
                  var V = W.uint32();
                  switch (V >>> 3) {
                    case 1:
                      {
                        F.quantile = W.double();
                        break;
                      }
                    case 2:
                      {
                        F.value = W.double();
                        break;
                      }
                    default:
                      W.skipType(V & 7);
                      break;
                  }
                }
                return F;
              };
              Y.decodeDelimited = function I(W) {
                if (!(W instanceof m0)) {
                  W = new m0(W);
                }
                return this.decode(W, W.uint32());
              };
              Y.verify = function I(W) {
                if (typeof W !== "object" || W === null) {
                  return "object expected";
                }
                if (W.quantile != null && W.hasOwnProperty("quantile")) {
                  if (typeof W.quantile !== "number") {
                    return "quantile: number expected";
                  }
                }
                if (W.value != null && W.hasOwnProperty("value")) {
                  if (typeof W.value !== "number") {
                    return "value: number expected";
                  }
                }
                return null;
              };
              Y.fromObject = function I(W) {
                if (W instanceof V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile) {
                  return W;
                }
                var J = new V1.opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile();
                if (W.quantile != null) {
                  J.quantile = Number(W.quantile);
                }
                if (W.value != null) {
                  J.value = Number(W.value);
                }
                return J;
              };
              Y.toObject = function I(W, J) {
                if (!J) {
                  J = {};
                }
                var X = {};
                if (J.defaults) {
                  X.quantile = 0;
                  X.value = 0;
                }
                if (W.quantile != null && W.hasOwnProperty("quantile")) {
                  X.quantile = J.json && !isFinite(W.quantile) ? String(W.quantile) : W.quantile;
                }
                if (W.value != null && W.hasOwnProperty("value")) {
                  X.value = J.json && !isFinite(W.value) ? String(W.value) : W.value;
                }
                return X;
              };
              Y.prototype.toJSON = function I() {
                return this.constructor.toObject(this, mQ.util.toJSONOptions);
              };
              Y.getTypeUrl = function I(W = "type.googleapis.com") {
                return W + "/opentelemetry.proto.metrics.v1.SummaryDataPoint.ValueAtQuantile";
              };
              return Y;
            }();
            return G;
          }();
          Z.Exemplar = function () {
            function G(I) {
              this.filteredAttributes = [];
              if (I) {
                for (var W = Object.keys(I), J = 0; J < W.length; ++J) {
                  if (I[W[J]] != null) {
                    this[W[J]] = I[W[J]];
                  }
                }
              }
            }
            G.prototype.filteredAttributes = z1.emptyArray;
            G.prototype.timeUnixNano = null;
            G.prototype.asDouble = null;
            G.prototype.asInt = null;
            G.prototype.spanId = null;
            G.prototype.traceId = null;
            var Y;
            Object.defineProperty(G.prototype, "value", {
              get: z1.oneOfGetter(Y = ["asDouble", "asInt"]),
              set: z1.oneOfSetter(Y)
            });
            G.create = function I(W) {
              return new G(W);
            };
            G.encode = function I(W, J) {
              if (!J) {
                J = V4.create();
              }
              if (W.timeUnixNano != null && Object.hasOwnProperty.call(W, "timeUnixNano")) {
                J.uint32(17).fixed64(W.timeUnixNano);
              }
              if (W.asDouble != null && Object.hasOwnProperty.call(W, "asDouble")) {
                J.uint32(25).double(W.asDouble);
              }
              if (W.spanId != null && Object.hasOwnProperty.call(W, "spanId")) {
                J.uint32(34).bytes(W.spanId);
              }
              if (W.traceId != null && Object.hasOwnProperty.call(W, "traceId")) {
                J.uint32(42).bytes(W.traceId);
              }
              if (W.asInt != null && Object.hasOwnProperty.call(W, "asInt")) {
                J.uint32(49).sfixed64(W.asInt);
              }
              if (W.filteredAttributes != null && W.filteredAttributes.length) {
                for (var X = 0; X < W.filteredAttributes.length; ++X) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(W.filteredAttributes[X], J.uint32(58).fork()).ldelim();
                }
              }
              return J;
            };
            G.encodeDelimited = function I(W, J) {
              return this.encode(W, J).ldelim();
            };
            G.decode = function I(W, J) {
              if (!(W instanceof m0)) {
                W = m0.create(W);
              }
              var X = J === undefined ? W.len : W.pos + J;
              var F = new V1.opentelemetry.proto.metrics.v1.Exemplar();
              while (W.pos < X) {
                var V = W.uint32();
                switch (V >>> 3) {
                  case 7:
                    {
                      if (!F.filteredAttributes || !F.filteredAttributes.length) {
                        F.filteredAttributes = [];
                      }
                      F.filteredAttributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(W, W.uint32()));
                      break;
                    }
                  case 2:
                    {
                      F.timeUnixNano = W.fixed64();
                      break;
                    }
                  case 3:
                    {
                      F.asDouble = W.double();
                      break;
                    }
                  case 6:
                    {
                      F.asInt = W.sfixed64();
                      break;
                    }
                  case 4:
                    {
                      F.spanId = W.bytes();
                      break;
                    }
                  case 5:
                    {
                      F.traceId = W.bytes();
                      break;
                    }
                  default:
                    W.skipType(V & 7);
                    break;
                }
              }
              return F;
            };
            G.decodeDelimited = function I(W) {
              if (!(W instanceof m0)) {
                W = new m0(W);
              }
              return this.decode(W, W.uint32());
            };
            G.verify = function I(W) {
              if (typeof W !== "object" || W === null) {
                return "object expected";
              }
              var J = {};
              if (W.filteredAttributes != null && W.hasOwnProperty("filteredAttributes")) {
                if (!Array.isArray(W.filteredAttributes)) {
                  return "filteredAttributes: array expected";
                }
                for (var X = 0; X < W.filteredAttributes.length; ++X) {
                  var F = V1.opentelemetry.proto.common.v1.KeyValue.verify(W.filteredAttributes[X]);
                  if (F) {
                    return "filteredAttributes." + F;
                  }
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (!z1.isInteger(W.timeUnixNano) && (!W.timeUnixNano || !z1.isInteger(W.timeUnixNano.low) || !z1.isInteger(W.timeUnixNano.high))) {
                  return "timeUnixNano: integer|Long expected";
                }
              }
              if (W.asDouble != null && W.hasOwnProperty("asDouble")) {
                J.value = 1;
                if (typeof W.asDouble !== "number") {
                  return "asDouble: number expected";
                }
              }
              if (W.asInt != null && W.hasOwnProperty("asInt")) {
                if (J.value === 1) {
                  return "value: multiple values";
                }
                J.value = 1;
                if (!z1.isInteger(W.asInt) && (!W.asInt || !z1.isInteger(W.asInt.low) || !z1.isInteger(W.asInt.high))) {
                  return "asInt: integer|Long expected";
                }
              }
              if (W.spanId != null && W.hasOwnProperty("spanId")) {
                if ((!W.spanId || typeof W.spanId.length !== "number") && !z1.isString(W.spanId)) {
                  return "spanId: buffer expected";
                }
              }
              if (W.traceId != null && W.hasOwnProperty("traceId")) {
                if ((!W.traceId || typeof W.traceId.length !== "number") && !z1.isString(W.traceId)) {
                  return "traceId: buffer expected";
                }
              }
              return null;
            };
            G.fromObject = function I(W) {
              if (W instanceof V1.opentelemetry.proto.metrics.v1.Exemplar) {
                return W;
              }
              var J = new V1.opentelemetry.proto.metrics.v1.Exemplar();
              if (W.filteredAttributes) {
                if (!Array.isArray(W.filteredAttributes)) {
                  throw TypeError(".opentelemetry.proto.metrics.v1.Exemplar.filteredAttributes: array expected");
                }
                J.filteredAttributes = [];
                for (var X = 0; X < W.filteredAttributes.length; ++X) {
                  if (typeof W.filteredAttributes[X] !== "object") {
                    throw TypeError(".opentelemetry.proto.metrics.v1.Exemplar.filteredAttributes: object expected");
                  }
                  J.filteredAttributes[X] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(W.filteredAttributes[X]);
                }
              }
              if (W.timeUnixNano != null) {
                if (z1.Long) {
                  (J.timeUnixNano = z1.Long.fromValue(W.timeUnixNano)).unsigned = false;
                } else if (typeof W.timeUnixNano === "string") {
                  J.timeUnixNano = parseInt(W.timeUnixNano, 10);
                } else if (typeof W.timeUnixNano === "number") {
                  J.timeUnixNano = W.timeUnixNano;
                } else if (typeof W.timeUnixNano === "object") {
                  J.timeUnixNano = new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber();
                }
              }
              if (W.asDouble != null) {
                J.asDouble = Number(W.asDouble);
              }
              if (W.asInt != null) {
                if (z1.Long) {
                  (J.asInt = z1.Long.fromValue(W.asInt)).unsigned = false;
                } else if (typeof W.asInt === "string") {
                  J.asInt = parseInt(W.asInt, 10);
                } else if (typeof W.asInt === "number") {
                  J.asInt = W.asInt;
                } else if (typeof W.asInt === "object") {
                  J.asInt = new z1.LongBits(W.asInt.low >>> 0, W.asInt.high >>> 0).toNumber();
                }
              }
              if (W.spanId != null) {
                if (typeof W.spanId === "string") {
                  z1.base64.decode(W.spanId, J.spanId = z1.newBuffer(z1.base64.length(W.spanId)), 0);
                } else if (W.spanId.length >= 0) {
                  J.spanId = W.spanId;
                }
              }
              if (W.traceId != null) {
                if (typeof W.traceId === "string") {
                  z1.base64.decode(W.traceId, J.traceId = z1.newBuffer(z1.base64.length(W.traceId)), 0);
                } else if (W.traceId.length >= 0) {
                  J.traceId = W.traceId;
                }
              }
              return J;
            };
            G.toObject = function I(W, J) {
              if (!J) {
                J = {};
              }
              var X = {};
              if (J.arrays || J.defaults) {
                X.filteredAttributes = [];
              }
              if (J.defaults) {
                if (z1.Long) {
                  var F = new z1.Long(0, 0, false);
                  X.timeUnixNano = J.longs === String ? F.toString() : J.longs === Number ? F.toNumber() : F;
                } else {
                  X.timeUnixNano = J.longs === String ? "0" : 0;
                }
                if (J.bytes === String) {
                  X.spanId = "";
                } else {
                  X.spanId = [];
                  if (J.bytes !== Array) {
                    X.spanId = z1.newBuffer(X.spanId);
                  }
                }
                if (J.bytes === String) {
                  X.traceId = "";
                } else {
                  X.traceId = [];
                  if (J.bytes !== Array) {
                    X.traceId = z1.newBuffer(X.traceId);
                  }
                }
              }
              if (W.timeUnixNano != null && W.hasOwnProperty("timeUnixNano")) {
                if (typeof W.timeUnixNano === "number") {
                  X.timeUnixNano = J.longs === String ? String(W.timeUnixNano) : W.timeUnixNano;
                } else {
                  X.timeUnixNano = J.longs === String ? z1.Long.prototype.toString.call(W.timeUnixNano) : J.longs === Number ? new z1.LongBits(W.timeUnixNano.low >>> 0, W.timeUnixNano.high >>> 0).toNumber() : W.timeUnixNano;
                }
              }
              if (W.asDouble != null && W.hasOwnProperty("asDouble")) {
                X.asDouble = J.json && !isFinite(W.asDouble) ? String(W.asDouble) : W.asDouble;
                if (J.oneofs) {
                  X.value = "asDouble";
                }
              }
              if (W.spanId != null && W.hasOwnProperty("spanId")) {
                X.spanId = J.bytes === String ? z1.base64.encode(W.spanId, 0, W.spanId.length) : J.bytes === Array ? Array.prototype.slice.call(W.spanId) : W.spanId;
              }
              if (W.traceId != null && W.hasOwnProperty("traceId")) {
                X.traceId = J.bytes === String ? z1.base64.encode(W.traceId, 0, W.traceId.length) : J.bytes === Array ? Array.prototype.slice.call(W.traceId) : W.traceId;
              }
              if (W.asInt != null && W.hasOwnProperty("asInt")) {
                if (typeof W.asInt === "number") {
                  X.asInt = J.longs === String ? String(W.asInt) : W.asInt;
                } else {
                  X.asInt = J.longs === String ? z1.Long.prototype.toString.call(W.asInt) : J.longs === Number ? new z1.LongBits(W.asInt.low >>> 0, W.asInt.high >>> 0).toNumber() : W.asInt;
                }
                if (J.oneofs) {
                  X.value = "asInt";
                }
              }
              if (W.filteredAttributes && W.filteredAttributes.length) {
                X.filteredAttributes = [];
                for (var V = 0; V < W.filteredAttributes.length; ++V) {
                  X.filteredAttributes[V] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(W.filteredAttributes[V], J);
                }
              }
              return X;
            };
            G.prototype.toJSON = function I() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function I(W = "type.googleapis.com") {
              return W + "/opentelemetry.proto.metrics.v1.Exemplar";
            };
            return G;
          }();
          return Z;
        }();
        return Q;
      }();
      B.logs = function () {
        var Q = {};
        Q.v1 = function () {
          var Z = {};
          Z.LogsData = function () {
            function G(Y) {
              this.resourceLogs = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.resourceLogs = z1.emptyArray;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.resourceLogs != null && I.resourceLogs.length) {
                for (var J = 0; J < I.resourceLogs.length; ++J) {
                  V1.opentelemetry.proto.logs.v1.ResourceLogs.encode(I.resourceLogs[J], W.uint32(10).fork()).ldelim();
                }
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.logs.v1.LogsData();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      if (!X.resourceLogs || !X.resourceLogs.length) {
                        X.resourceLogs = [];
                      }
                      X.resourceLogs.push(V1.opentelemetry.proto.logs.v1.ResourceLogs.decode(I, I.uint32()));
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.resourceLogs != null && I.hasOwnProperty("resourceLogs")) {
                if (!Array.isArray(I.resourceLogs)) {
                  return "resourceLogs: array expected";
                }
                for (var W = 0; W < I.resourceLogs.length; ++W) {
                  var J = V1.opentelemetry.proto.logs.v1.ResourceLogs.verify(I.resourceLogs[W]);
                  if (J) {
                    return "resourceLogs." + J;
                  }
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.logs.v1.LogsData) {
                return I;
              }
              var W = new V1.opentelemetry.proto.logs.v1.LogsData();
              if (I.resourceLogs) {
                if (!Array.isArray(I.resourceLogs)) {
                  throw TypeError(".opentelemetry.proto.logs.v1.LogsData.resourceLogs: array expected");
                }
                W.resourceLogs = [];
                for (var J = 0; J < I.resourceLogs.length; ++J) {
                  if (typeof I.resourceLogs[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.logs.v1.LogsData.resourceLogs: object expected");
                  }
                  W.resourceLogs[J] = V1.opentelemetry.proto.logs.v1.ResourceLogs.fromObject(I.resourceLogs[J]);
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.resourceLogs = [];
              }
              if (I.resourceLogs && I.resourceLogs.length) {
                J.resourceLogs = [];
                for (var X = 0; X < I.resourceLogs.length; ++X) {
                  J.resourceLogs[X] = V1.opentelemetry.proto.logs.v1.ResourceLogs.toObject(I.resourceLogs[X], W);
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.logs.v1.LogsData";
            };
            return G;
          }();
          Z.ResourceLogs = function () {
            function G(Y) {
              this.scopeLogs = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.resource = null;
            G.prototype.scopeLogs = z1.emptyArray;
            G.prototype.schemaUrl = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.resource != null && Object.hasOwnProperty.call(I, "resource")) {
                V1.opentelemetry.proto.resource.v1.Resource.encode(I.resource, W.uint32(10).fork()).ldelim();
              }
              if (I.scopeLogs != null && I.scopeLogs.length) {
                for (var J = 0; J < I.scopeLogs.length; ++J) {
                  V1.opentelemetry.proto.logs.v1.ScopeLogs.encode(I.scopeLogs[J], W.uint32(18).fork()).ldelim();
                }
              }
              if (I.schemaUrl != null && Object.hasOwnProperty.call(I, "schemaUrl")) {
                W.uint32(26).string(I.schemaUrl);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.logs.v1.ResourceLogs();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.resource = V1.opentelemetry.proto.resource.v1.Resource.decode(I, I.uint32());
                      break;
                    }
                  case 2:
                    {
                      if (!X.scopeLogs || !X.scopeLogs.length) {
                        X.scopeLogs = [];
                      }
                      X.scopeLogs.push(V1.opentelemetry.proto.logs.v1.ScopeLogs.decode(I, I.uint32()));
                      break;
                    }
                  case 3:
                    {
                      X.schemaUrl = I.string();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.resource != null && I.hasOwnProperty("resource")) {
                var W = V1.opentelemetry.proto.resource.v1.Resource.verify(I.resource);
                if (W) {
                  return "resource." + W;
                }
              }
              if (I.scopeLogs != null && I.hasOwnProperty("scopeLogs")) {
                if (!Array.isArray(I.scopeLogs)) {
                  return "scopeLogs: array expected";
                }
                for (var J = 0; J < I.scopeLogs.length; ++J) {
                  var W = V1.opentelemetry.proto.logs.v1.ScopeLogs.verify(I.scopeLogs[J]);
                  if (W) {
                    return "scopeLogs." + W;
                  }
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                if (!z1.isString(I.schemaUrl)) {
                  return "schemaUrl: string expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.logs.v1.ResourceLogs) {
                return I;
              }
              var W = new V1.opentelemetry.proto.logs.v1.ResourceLogs();
              if (I.resource != null) {
                if (typeof I.resource !== "object") {
                  throw TypeError(".opentelemetry.proto.logs.v1.ResourceLogs.resource: object expected");
                }
                W.resource = V1.opentelemetry.proto.resource.v1.Resource.fromObject(I.resource);
              }
              if (I.scopeLogs) {
                if (!Array.isArray(I.scopeLogs)) {
                  throw TypeError(".opentelemetry.proto.logs.v1.ResourceLogs.scopeLogs: array expected");
                }
                W.scopeLogs = [];
                for (var J = 0; J < I.scopeLogs.length; ++J) {
                  if (typeof I.scopeLogs[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.logs.v1.ResourceLogs.scopeLogs: object expected");
                  }
                  W.scopeLogs[J] = V1.opentelemetry.proto.logs.v1.ScopeLogs.fromObject(I.scopeLogs[J]);
                }
              }
              if (I.schemaUrl != null) {
                W.schemaUrl = String(I.schemaUrl);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.scopeLogs = [];
              }
              if (W.defaults) {
                J.resource = null;
                J.schemaUrl = "";
              }
              if (I.resource != null && I.hasOwnProperty("resource")) {
                J.resource = V1.opentelemetry.proto.resource.v1.Resource.toObject(I.resource, W);
              }
              if (I.scopeLogs && I.scopeLogs.length) {
                J.scopeLogs = [];
                for (var X = 0; X < I.scopeLogs.length; ++X) {
                  J.scopeLogs[X] = V1.opentelemetry.proto.logs.v1.ScopeLogs.toObject(I.scopeLogs[X], W);
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                J.schemaUrl = I.schemaUrl;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.logs.v1.ResourceLogs";
            };
            return G;
          }();
          Z.ScopeLogs = function () {
            function G(Y) {
              this.logRecords = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.scope = null;
            G.prototype.logRecords = z1.emptyArray;
            G.prototype.schemaUrl = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.scope != null && Object.hasOwnProperty.call(I, "scope")) {
                V1.opentelemetry.proto.common.v1.InstrumentationScope.encode(I.scope, W.uint32(10).fork()).ldelim();
              }
              if (I.logRecords != null && I.logRecords.length) {
                for (var J = 0; J < I.logRecords.length; ++J) {
                  V1.opentelemetry.proto.logs.v1.LogRecord.encode(I.logRecords[J], W.uint32(18).fork()).ldelim();
                }
              }
              if (I.schemaUrl != null && Object.hasOwnProperty.call(I, "schemaUrl")) {
                W.uint32(26).string(I.schemaUrl);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.logs.v1.ScopeLogs();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.decode(I, I.uint32());
                      break;
                    }
                  case 2:
                    {
                      if (!X.logRecords || !X.logRecords.length) {
                        X.logRecords = [];
                      }
                      X.logRecords.push(V1.opentelemetry.proto.logs.v1.LogRecord.decode(I, I.uint32()));
                      break;
                    }
                  case 3:
                    {
                      X.schemaUrl = I.string();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.scope != null && I.hasOwnProperty("scope")) {
                var W = V1.opentelemetry.proto.common.v1.InstrumentationScope.verify(I.scope);
                if (W) {
                  return "scope." + W;
                }
              }
              if (I.logRecords != null && I.hasOwnProperty("logRecords")) {
                if (!Array.isArray(I.logRecords)) {
                  return "logRecords: array expected";
                }
                for (var J = 0; J < I.logRecords.length; ++J) {
                  var W = V1.opentelemetry.proto.logs.v1.LogRecord.verify(I.logRecords[J]);
                  if (W) {
                    return "logRecords." + W;
                  }
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                if (!z1.isString(I.schemaUrl)) {
                  return "schemaUrl: string expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.logs.v1.ScopeLogs) {
                return I;
              }
              var W = new V1.opentelemetry.proto.logs.v1.ScopeLogs();
              if (I.scope != null) {
                if (typeof I.scope !== "object") {
                  throw TypeError(".opentelemetry.proto.logs.v1.ScopeLogs.scope: object expected");
                }
                W.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.fromObject(I.scope);
              }
              if (I.logRecords) {
                if (!Array.isArray(I.logRecords)) {
                  throw TypeError(".opentelemetry.proto.logs.v1.ScopeLogs.logRecords: array expected");
                }
                W.logRecords = [];
                for (var J = 0; J < I.logRecords.length; ++J) {
                  if (typeof I.logRecords[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.logs.v1.ScopeLogs.logRecords: object expected");
                  }
                  W.logRecords[J] = V1.opentelemetry.proto.logs.v1.LogRecord.fromObject(I.logRecords[J]);
                }
              }
              if (I.schemaUrl != null) {
                W.schemaUrl = String(I.schemaUrl);
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.logRecords = [];
              }
              if (W.defaults) {
                J.scope = null;
                J.schemaUrl = "";
              }
              if (I.scope != null && I.hasOwnProperty("scope")) {
                J.scope = V1.opentelemetry.proto.common.v1.InstrumentationScope.toObject(I.scope, W);
              }
              if (I.logRecords && I.logRecords.length) {
                J.logRecords = [];
                for (var X = 0; X < I.logRecords.length; ++X) {
                  J.logRecords[X] = V1.opentelemetry.proto.logs.v1.LogRecord.toObject(I.logRecords[X], W);
                }
              }
              if (I.schemaUrl != null && I.hasOwnProperty("schemaUrl")) {
                J.schemaUrl = I.schemaUrl;
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.logs.v1.ScopeLogs";
            };
            return G;
          }();
          Z.SeverityNumber = function () {
            var G = {};
            var Y = Object.create(G);
            Y[G[0] = "SEVERITY_NUMBER_UNSPECIFIED"] = 0;
            Y[G[1] = "SEVERITY_NUMBER_TRACE"] = 1;
            Y[G[2] = "SEVERITY_NUMBER_TRACE2"] = 2;
            Y[G[3] = "SEVERITY_NUMBER_TRACE3"] = 3;
            Y[G[4] = "SEVERITY_NUMBER_TRACE4"] = 4;
            Y[G[5] = "SEVERITY_NUMBER_DEBUG"] = 5;
            Y[G[6] = "SEVERITY_NUMBER_DEBUG2"] = 6;
            Y[G[7] = "SEVERITY_NUMBER_DEBUG3"] = 7;
            Y[G[8] = "SEVERITY_NUMBER_DEBUG4"] = 8;
            Y[G[9] = "SEVERITY_NUMBER_INFO"] = 9;
            Y[G[10] = "SEVERITY_NUMBER_INFO2"] = 10;
            Y[G[11] = "SEVERITY_NUMBER_INFO3"] = 11;
            Y[G[12] = "SEVERITY_NUMBER_INFO4"] = 12;
            Y[G[13] = "SEVERITY_NUMBER_WARN"] = 13;
            Y[G[14] = "SEVERITY_NUMBER_WARN2"] = 14;
            Y[G[15] = "SEVERITY_NUMBER_WARN3"] = 15;
            Y[G[16] = "SEVERITY_NUMBER_WARN4"] = 16;
            Y[G[17] = "SEVERITY_NUMBER_ERROR"] = 17;
            Y[G[18] = "SEVERITY_NUMBER_ERROR2"] = 18;
            Y[G[19] = "SEVERITY_NUMBER_ERROR3"] = 19;
            Y[G[20] = "SEVERITY_NUMBER_ERROR4"] = 20;
            Y[G[21] = "SEVERITY_NUMBER_FATAL"] = 21;
            Y[G[22] = "SEVERITY_NUMBER_FATAL2"] = 22;
            Y[G[23] = "SEVERITY_NUMBER_FATAL3"] = 23;
            Y[G[24] = "SEVERITY_NUMBER_FATAL4"] = 24;
            return Y;
          }();
          Z.LogRecordFlags = function () {
            var G = {};
            var Y = Object.create(G);
            Y[G[0] = "LOG_RECORD_FLAGS_DO_NOT_USE"] = 0;
            Y[G[255] = "LOG_RECORD_FLAGS_TRACE_FLAGS_MASK"] = 255;
            return Y;
          }();
          Z.LogRecord = function () {
            function G(Y) {
              this.attributes = [];
              if (Y) {
                for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
                  if (Y[I[W]] != null) {
                    this[I[W]] = Y[I[W]];
                  }
                }
              }
            }
            G.prototype.timeUnixNano = null;
            G.prototype.observedTimeUnixNano = null;
            G.prototype.severityNumber = null;
            G.prototype.severityText = null;
            G.prototype.body = null;
            G.prototype.attributes = z1.emptyArray;
            G.prototype.droppedAttributesCount = null;
            G.prototype.flags = null;
            G.prototype.traceId = null;
            G.prototype.spanId = null;
            G.create = function Y(I) {
              return new G(I);
            };
            G.encode = function Y(I, W) {
              if (!W) {
                W = V4.create();
              }
              if (I.timeUnixNano != null && Object.hasOwnProperty.call(I, "timeUnixNano")) {
                W.uint32(9).fixed64(I.timeUnixNano);
              }
              if (I.severityNumber != null && Object.hasOwnProperty.call(I, "severityNumber")) {
                W.uint32(16).int32(I.severityNumber);
              }
              if (I.severityText != null && Object.hasOwnProperty.call(I, "severityText")) {
                W.uint32(26).string(I.severityText);
              }
              if (I.body != null && Object.hasOwnProperty.call(I, "body")) {
                V1.opentelemetry.proto.common.v1.AnyValue.encode(I.body, W.uint32(42).fork()).ldelim();
              }
              if (I.attributes != null && I.attributes.length) {
                for (var J = 0; J < I.attributes.length; ++J) {
                  V1.opentelemetry.proto.common.v1.KeyValue.encode(I.attributes[J], W.uint32(50).fork()).ldelim();
                }
              }
              if (I.droppedAttributesCount != null && Object.hasOwnProperty.call(I, "droppedAttributesCount")) {
                W.uint32(56).uint32(I.droppedAttributesCount);
              }
              if (I.flags != null && Object.hasOwnProperty.call(I, "flags")) {
                W.uint32(69).fixed32(I.flags);
              }
              if (I.traceId != null && Object.hasOwnProperty.call(I, "traceId")) {
                W.uint32(74).bytes(I.traceId);
              }
              if (I.spanId != null && Object.hasOwnProperty.call(I, "spanId")) {
                W.uint32(82).bytes(I.spanId);
              }
              if (I.observedTimeUnixNano != null && Object.hasOwnProperty.call(I, "observedTimeUnixNano")) {
                W.uint32(89).fixed64(I.observedTimeUnixNano);
              }
              return W;
            };
            G.encodeDelimited = function Y(I, W) {
              return this.encode(I, W).ldelim();
            };
            G.decode = function Y(I, W) {
              if (!(I instanceof m0)) {
                I = m0.create(I);
              }
              var J = W === undefined ? I.len : I.pos + W;
              var X = new V1.opentelemetry.proto.logs.v1.LogRecord();
              while (I.pos < J) {
                var F = I.uint32();
                switch (F >>> 3) {
                  case 1:
                    {
                      X.timeUnixNano = I.fixed64();
                      break;
                    }
                  case 11:
                    {
                      X.observedTimeUnixNano = I.fixed64();
                      break;
                    }
                  case 2:
                    {
                      X.severityNumber = I.int32();
                      break;
                    }
                  case 3:
                    {
                      X.severityText = I.string();
                      break;
                    }
                  case 5:
                    {
                      X.body = V1.opentelemetry.proto.common.v1.AnyValue.decode(I, I.uint32());
                      break;
                    }
                  case 6:
                    {
                      if (!X.attributes || !X.attributes.length) {
                        X.attributes = [];
                      }
                      X.attributes.push(V1.opentelemetry.proto.common.v1.KeyValue.decode(I, I.uint32()));
                      break;
                    }
                  case 7:
                    {
                      X.droppedAttributesCount = I.uint32();
                      break;
                    }
                  case 8:
                    {
                      X.flags = I.fixed32();
                      break;
                    }
                  case 9:
                    {
                      X.traceId = I.bytes();
                      break;
                    }
                  case 10:
                    {
                      X.spanId = I.bytes();
                      break;
                    }
                  default:
                    I.skipType(F & 7);
                    break;
                }
              }
              return X;
            };
            G.decodeDelimited = function Y(I) {
              if (!(I instanceof m0)) {
                I = new m0(I);
              }
              return this.decode(I, I.uint32());
            };
            G.verify = function Y(I) {
              if (typeof I !== "object" || I === null) {
                return "object expected";
              }
              if (I.timeUnixNano != null && I.hasOwnProperty("timeUnixNano")) {
                if (!z1.isInteger(I.timeUnixNano) && (!I.timeUnixNano || !z1.isInteger(I.timeUnixNano.low) || !z1.isInteger(I.timeUnixNano.high))) {
                  return "timeUnixNano: integer|Long expected";
                }
              }
              if (I.observedTimeUnixNano != null && I.hasOwnProperty("observedTimeUnixNano")) {
                if (!z1.isInteger(I.observedTimeUnixNano) && (!I.observedTimeUnixNano || !z1.isInteger(I.observedTimeUnixNano.low) || !z1.isInteger(I.observedTimeUnixNano.high))) {
                  return "observedTimeUnixNano: integer|Long expected";
                }
              }
              if (I.severityNumber != null && I.hasOwnProperty("severityNumber")) {
                switch (I.severityNumber) {
                  default:
                    return "severityNumber: enum value expected";
                  case 0:
                  case 1:
                  case 2:
                  case 3:
                  case 4:
                  case 5:
                  case 6:
                  case 7:
                  case 8:
                  case 9:
                  case 10:
                  case 11:
                  case 12:
                  case 13:
                  case 14:
                  case 15:
                  case 16:
                  case 17:
                  case 18:
                  case 19:
                  case 20:
                  case 21:
                  case 22:
                  case 23:
                  case 24:
                    break;
                }
              }
              if (I.severityText != null && I.hasOwnProperty("severityText")) {
                if (!z1.isString(I.severityText)) {
                  return "severityText: string expected";
                }
              }
              if (I.body != null && I.hasOwnProperty("body")) {
                var W = V1.opentelemetry.proto.common.v1.AnyValue.verify(I.body);
                if (W) {
                  return "body." + W;
                }
              }
              if (I.attributes != null && I.hasOwnProperty("attributes")) {
                if (!Array.isArray(I.attributes)) {
                  return "attributes: array expected";
                }
                for (var J = 0; J < I.attributes.length; ++J) {
                  var W = V1.opentelemetry.proto.common.v1.KeyValue.verify(I.attributes[J]);
                  if (W) {
                    return "attributes." + W;
                  }
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                if (!z1.isInteger(I.droppedAttributesCount)) {
                  return "droppedAttributesCount: integer expected";
                }
              }
              if (I.flags != null && I.hasOwnProperty("flags")) {
                if (!z1.isInteger(I.flags)) {
                  return "flags: integer expected";
                }
              }
              if (I.traceId != null && I.hasOwnProperty("traceId")) {
                if ((!I.traceId || typeof I.traceId.length !== "number") && !z1.isString(I.traceId)) {
                  return "traceId: buffer expected";
                }
              }
              if (I.spanId != null && I.hasOwnProperty("spanId")) {
                if ((!I.spanId || typeof I.spanId.length !== "number") && !z1.isString(I.spanId)) {
                  return "spanId: buffer expected";
                }
              }
              return null;
            };
            G.fromObject = function Y(I) {
              if (I instanceof V1.opentelemetry.proto.logs.v1.LogRecord) {
                return I;
              }
              var W = new V1.opentelemetry.proto.logs.v1.LogRecord();
              if (I.timeUnixNano != null) {
                if (z1.Long) {
                  (W.timeUnixNano = z1.Long.fromValue(I.timeUnixNano)).unsigned = false;
                } else if (typeof I.timeUnixNano === "string") {
                  W.timeUnixNano = parseInt(I.timeUnixNano, 10);
                } else if (typeof I.timeUnixNano === "number") {
                  W.timeUnixNano = I.timeUnixNano;
                } else if (typeof I.timeUnixNano === "object") {
                  W.timeUnixNano = new z1.LongBits(I.timeUnixNano.low >>> 0, I.timeUnixNano.high >>> 0).toNumber();
                }
              }
              if (I.observedTimeUnixNano != null) {
                if (z1.Long) {
                  (W.observedTimeUnixNano = z1.Long.fromValue(I.observedTimeUnixNano)).unsigned = false;
                } else if (typeof I.observedTimeUnixNano === "string") {
                  W.observedTimeUnixNano = parseInt(I.observedTimeUnixNano, 10);
                } else if (typeof I.observedTimeUnixNano === "number") {
                  W.observedTimeUnixNano = I.observedTimeUnixNano;
                } else if (typeof I.observedTimeUnixNano === "object") {
                  W.observedTimeUnixNano = new z1.LongBits(I.observedTimeUnixNano.low >>> 0, I.observedTimeUnixNano.high >>> 0).toNumber();
                }
              }
              switch (I.severityNumber) {
                default:
                  if (typeof I.severityNumber === "number") {
                    W.severityNumber = I.severityNumber;
                    break;
                  }
                  break;
                case "SEVERITY_NUMBER_UNSPECIFIED":
                case 0:
                  W.severityNumber = 0;
                  break;
                case "SEVERITY_NUMBER_TRACE":
                case 1:
                  W.severityNumber = 1;
                  break;
                case "SEVERITY_NUMBER_TRACE2":
                case 2:
                  W.severityNumber = 2;
                  break;
                case "SEVERITY_NUMBER_TRACE3":
                case 3:
                  W.severityNumber = 3;
                  break;
                case "SEVERITY_NUMBER_TRACE4":
                case 4:
                  W.severityNumber = 4;
                  break;
                case "SEVERITY_NUMBER_DEBUG":
                case 5:
                  W.severityNumber = 5;
                  break;
                case "SEVERITY_NUMBER_DEBUG2":
                case 6:
                  W.severityNumber = 6;
                  break;
                case "SEVERITY_NUMBER_DEBUG3":
                case 7:
                  W.severityNumber = 7;
                  break;
                case "SEVERITY_NUMBER_DEBUG4":
                case 8:
                  W.severityNumber = 8;
                  break;
                case "SEVERITY_NUMBER_INFO":
                case 9:
                  W.severityNumber = 9;
                  break;
                case "SEVERITY_NUMBER_INFO2":
                case 10:
                  W.severityNumber = 10;
                  break;
                case "SEVERITY_NUMBER_INFO3":
                case 11:
                  W.severityNumber = 11;
                  break;
                case "SEVERITY_NUMBER_INFO4":
                case 12:
                  W.severityNumber = 12;
                  break;
                case "SEVERITY_NUMBER_WARN":
                case 13:
                  W.severityNumber = 13;
                  break;
                case "SEVERITY_NUMBER_WARN2":
                case 14:
                  W.severityNumber = 14;
                  break;
                case "SEVERITY_NUMBER_WARN3":
                case 15:
                  W.severityNumber = 15;
                  break;
                case "SEVERITY_NUMBER_WARN4":
                case 16:
                  W.severityNumber = 16;
                  break;
                case "SEVERITY_NUMBER_ERROR":
                case 17:
                  W.severityNumber = 17;
                  break;
                case "SEVERITY_NUMBER_ERROR2":
                case 18:
                  W.severityNumber = 18;
                  break;
                case "SEVERITY_NUMBER_ERROR3":
                case 19:
                  W.severityNumber = 19;
                  break;
                case "SEVERITY_NUMBER_ERROR4":
                case 20:
                  W.severityNumber = 20;
                  break;
                case "SEVERITY_NUMBER_FATAL":
                case 21:
                  W.severityNumber = 21;
                  break;
                case "SEVERITY_NUMBER_FATAL2":
                case 22:
                  W.severityNumber = 22;
                  break;
                case "SEVERITY_NUMBER_FATAL3":
                case 23:
                  W.severityNumber = 23;
                  break;
                case "SEVERITY_NUMBER_FATAL4":
                case 24:
                  W.severityNumber = 24;
                  break;
              }
              if (I.severityText != null) {
                W.severityText = String(I.severityText);
              }
              if (I.body != null) {
                if (typeof I.body !== "object") {
                  throw TypeError(".opentelemetry.proto.logs.v1.LogRecord.body: object expected");
                }
                W.body = V1.opentelemetry.proto.common.v1.AnyValue.fromObject(I.body);
              }
              if (I.attributes) {
                if (!Array.isArray(I.attributes)) {
                  throw TypeError(".opentelemetry.proto.logs.v1.LogRecord.attributes: array expected");
                }
                W.attributes = [];
                for (var J = 0; J < I.attributes.length; ++J) {
                  if (typeof I.attributes[J] !== "object") {
                    throw TypeError(".opentelemetry.proto.logs.v1.LogRecord.attributes: object expected");
                  }
                  W.attributes[J] = V1.opentelemetry.proto.common.v1.KeyValue.fromObject(I.attributes[J]);
                }
              }
              if (I.droppedAttributesCount != null) {
                W.droppedAttributesCount = I.droppedAttributesCount >>> 0;
              }
              if (I.flags != null) {
                W.flags = I.flags >>> 0;
              }
              if (I.traceId != null) {
                if (typeof I.traceId === "string") {
                  z1.base64.decode(I.traceId, W.traceId = z1.newBuffer(z1.base64.length(I.traceId)), 0);
                } else if (I.traceId.length >= 0) {
                  W.traceId = I.traceId;
                }
              }
              if (I.spanId != null) {
                if (typeof I.spanId === "string") {
                  z1.base64.decode(I.spanId, W.spanId = z1.newBuffer(z1.base64.length(I.spanId)), 0);
                } else if (I.spanId.length >= 0) {
                  W.spanId = I.spanId;
                }
              }
              return W;
            };
            G.toObject = function Y(I, W) {
              if (!W) {
                W = {};
              }
              var J = {};
              if (W.arrays || W.defaults) {
                J.attributes = [];
              }
              if (W.defaults) {
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.timeUnixNano = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.timeUnixNano = W.longs === String ? "0" : 0;
                }
                J.severityNumber = W.enums === String ? "SEVERITY_NUMBER_UNSPECIFIED" : 0;
                J.severityText = "";
                J.body = null;
                J.droppedAttributesCount = 0;
                J.flags = 0;
                if (W.bytes === String) {
                  J.traceId = "";
                } else {
                  J.traceId = [];
                  if (W.bytes !== Array) {
                    J.traceId = z1.newBuffer(J.traceId);
                  }
                }
                if (W.bytes === String) {
                  J.spanId = "";
                } else {
                  J.spanId = [];
                  if (W.bytes !== Array) {
                    J.spanId = z1.newBuffer(J.spanId);
                  }
                }
                if (z1.Long) {
                  var X = new z1.Long(0, 0, false);
                  J.observedTimeUnixNano = W.longs === String ? X.toString() : W.longs === Number ? X.toNumber() : X;
                } else {
                  J.observedTimeUnixNano = W.longs === String ? "0" : 0;
                }
              }
              if (I.timeUnixNano != null && I.hasOwnProperty("timeUnixNano")) {
                if (typeof I.timeUnixNano === "number") {
                  J.timeUnixNano = W.longs === String ? String(I.timeUnixNano) : I.timeUnixNano;
                } else {
                  J.timeUnixNano = W.longs === String ? z1.Long.prototype.toString.call(I.timeUnixNano) : W.longs === Number ? new z1.LongBits(I.timeUnixNano.low >>> 0, I.timeUnixNano.high >>> 0).toNumber() : I.timeUnixNano;
                }
              }
              if (I.severityNumber != null && I.hasOwnProperty("severityNumber")) {
                J.severityNumber = W.enums === String ? V1.opentelemetry.proto.logs.v1.SeverityNumber[I.severityNumber] === undefined ? I.severityNumber : V1.opentelemetry.proto.logs.v1.SeverityNumber[I.severityNumber] : I.severityNumber;
              }
              if (I.severityText != null && I.hasOwnProperty("severityText")) {
                J.severityText = I.severityText;
              }
              if (I.body != null && I.hasOwnProperty("body")) {
                J.body = V1.opentelemetry.proto.common.v1.AnyValue.toObject(I.body, W);
              }
              if (I.attributes && I.attributes.length) {
                J.attributes = [];
                for (var F = 0; F < I.attributes.length; ++F) {
                  J.attributes[F] = V1.opentelemetry.proto.common.v1.KeyValue.toObject(I.attributes[F], W);
                }
              }
              if (I.droppedAttributesCount != null && I.hasOwnProperty("droppedAttributesCount")) {
                J.droppedAttributesCount = I.droppedAttributesCount;
              }
              if (I.flags != null && I.hasOwnProperty("flags")) {
                J.flags = I.flags;
              }
              if (I.traceId != null && I.hasOwnProperty("traceId")) {
                J.traceId = W.bytes === String ? z1.base64.encode(I.traceId, 0, I.traceId.length) : W.bytes === Array ? Array.prototype.slice.call(I.traceId) : I.traceId;
              }
              if (I.spanId != null && I.hasOwnProperty("spanId")) {
                J.spanId = W.bytes === String ? z1.base64.encode(I.spanId, 0, I.spanId.length) : W.bytes === Array ? Array.prototype.slice.call(I.spanId) : I.spanId;
              }
              if (I.observedTimeUnixNano != null && I.hasOwnProperty("observedTimeUnixNano")) {
                if (typeof I.observedTimeUnixNano === "number") {
                  J.observedTimeUnixNano = W.longs === String ? String(I.observedTimeUnixNano) : I.observedTimeUnixNano;
                } else {
                  J.observedTimeUnixNano = W.longs === String ? z1.Long.prototype.toString.call(I.observedTimeUnixNano) : W.longs === Number ? new z1.LongBits(I.observedTimeUnixNano.low >>> 0, I.observedTimeUnixNano.high >>> 0).toNumber() : I.observedTimeUnixNano;
                }
              }
              return J;
            };
            G.prototype.toJSON = function Y() {
              return this.constructor.toObject(this, mQ.util.toJSONOptions);
            };
            G.getTypeUrl = function Y(I = "type.googleapis.com") {
              return I + "/opentelemetry.proto.logs.v1.LogRecord";
            };
            return G;
          }();
          return Z;
        }();
        return Q;
      }();
      return B;
    }();
    return A;
  }();
  $CB.exports = V1;
}