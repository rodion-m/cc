(e4, iqB) => {
  var OV = Cv1();
  iqB.exports = e4 = OV.descriptor = OV.Root.fromJSON(nw0()).lookup(".google.protobuf");
  var {
    Namespace: cqB,
    Root: GY1,
    Enum: oP,
    Type: Wv,
    Field: Jv,
    MapField: q75,
    OneOf: Uv1,
    Service: YY1,
    Method: Ev1
  } = OV;
  GY1.fromDescriptor = function A(B) {
    if (typeof B.length === "number") {
      B = e4.FileDescriptorSet.decode(B);
    }
    var Q = new GY1();
    if (B.file) {
      var Z;
      var G;
      for (var Y = 0, I; Y < B.file.length; ++Y) {
        G = Q;
        if ((Z = B.file[Y]).package && Z.package.length) {
          G = Q.define(Z.package);
        }
        if (Z.name && Z.name.length) {
          Q.files.push(G.filename = Z.name);
        }
        if (Z.messageType) {
          for (I = 0; I < Z.messageType.length; ++I) {
            G.add(Wv.fromDescriptor(Z.messageType[I], Z.syntax));
          }
        }
        if (Z.enumType) {
          for (I = 0; I < Z.enumType.length; ++I) {
            G.add(oP.fromDescriptor(Z.enumType[I]));
          }
        }
        if (Z.extension) {
          for (I = 0; I < Z.extension.length; ++I) {
            G.add(Jv.fromDescriptor(Z.extension[I]));
          }
        }
        if (Z.service) {
          for (I = 0; I < Z.service.length; ++I) {
            G.add(YY1.fromDescriptor(Z.service[I]));
          }
        }
        var W = q11(Z.options, e4.FileOptions);
        if (W) {
          var J = Object.keys(W);
          for (I = 0; I < J.length; ++I) {
            G.setOption(J[I], W[J[I]]);
          }
        }
      }
    }
    return Q;
  };
  GY1.prototype.toDescriptor = function A(B) {
    var Q = e4.FileDescriptorSet.create();
    lqB(this, Q.file, B);
    return Q;
  };
  function lqB(A, B, Q) {
    var Z = e4.FileDescriptorProto.create({
      name: A.filename || (A.fullName.substring(1).replace(/\./g, "_") || "root") + ".proto"
    });
    if (Q) {
      Z.syntax = Q;
    }
    if (!(A instanceof GY1)) {
      Z.package = A.fullName.substring(1);
    }
    for (var G = 0, Y; G < A.nestedArray.length; ++G) {
      if ((Y = A._nestedArray[G]) instanceof Wv) {
        Z.messageType.push(Y.toDescriptor(Q));
      } else if (Y instanceof oP) {
        Z.enumType.push(Y.toDescriptor());
      } else if (Y instanceof Jv) {
        Z.extension.push(Y.toDescriptor(Q));
      } else if (Y instanceof YY1) {
        Z.service.push(Y.toDescriptor());
      } else if (Y instanceof cqB) {
        lqB(Y, B, Q);
      }
    }
    Z.options = N11(A.options, e4.FileOptions);
    if (Z.messageType.length + Z.enumType.length + Z.extension.length + Z.service.length) {
      B.push(Z);
    }
  }
  var N75 = 0;
  Wv.fromDescriptor = function A(B, Q) {
    if (typeof B.length === "number") {
      B = e4.DescriptorProto.decode(B);
    }
    var Z = new Wv(B.name.length ? B.name : "Type" + N75++, q11(B.options, e4.MessageOptions));
    var G;
    if (B.oneofDecl) {
      for (G = 0; G < B.oneofDecl.length; ++G) {
        Z.add(Uv1.fromDescriptor(B.oneofDecl[G]));
      }
    }
    if (B.field) {
      for (G = 0; G < B.field.length; ++G) {
        var Y = Jv.fromDescriptor(B.field[G], Q);
        Z.add(Y);
        if (B.field[G].hasOwnProperty("oneofIndex")) {
          Z.oneofsArray[B.field[G].oneofIndex].add(Y);
        }
      }
    }
    if (B.extension) {
      for (G = 0; G < B.extension.length; ++G) {
        Z.add(Jv.fromDescriptor(B.extension[G], Q));
      }
    }
    if (B.nestedType) {
      for (G = 0; G < B.nestedType.length; ++G) {
        Z.add(Wv.fromDescriptor(B.nestedType[G], Q));
        if (B.nestedType[G].options && B.nestedType[G].options.mapEntry) {
          Z.setOption("map_entry", true);
        }
      }
    }
    if (B.enumType) {
      for (G = 0; G < B.enumType.length; ++G) {
        Z.add(oP.fromDescriptor(B.enumType[G]));
      }
    }
    if (B.extensionRange && B.extensionRange.length) {
      Z.extensions = [];
      for (G = 0; G < B.extensionRange.length; ++G) {
        Z.extensions.push([B.extensionRange[G].start, B.extensionRange[G].end]);
      }
    }
    if (B.reservedRange && B.reservedRange.length || B.reservedName && B.reservedName.length) {
      Z.reserved = [];
      if (B.reservedRange) {
        for (G = 0; G < B.reservedRange.length; ++G) {
          Z.reserved.push([B.reservedRange[G].start, B.reservedRange[G].end]);
        }
      }
      if (B.reservedName) {
        for (G = 0; G < B.reservedName.length; ++G) {
          Z.reserved.push(B.reservedName[G]);
        }
      }
    }
    return Z;
  };
  Wv.prototype.toDescriptor = function A(B) {
    var Q = e4.DescriptorProto.create({
      name: this.name
    });
    var Z;
    for (Z = 0; Z < this.fieldsArray.length; ++Z) {
      var G;
      Q.field.push(G = this._fieldsArray[Z].toDescriptor(B));
      if (this._fieldsArray[Z] instanceof q75) {
        var Y = aw0(this._fieldsArray[Z].keyType, this._fieldsArray[Z].resolvedKeyType);
        var I = aw0(this._fieldsArray[Z].type, this._fieldsArray[Z].resolvedType);
        var W = I === 11 || I === 14 ? this._fieldsArray[Z].resolvedType && pqB(this.parent, this._fieldsArray[Z].resolvedType) || this._fieldsArray[Z].type : undefined;
        Q.nestedType.push(e4.DescriptorProto.create({
          name: G.typeName,
          field: [e4.FieldDescriptorProto.create({
            name: "key",
            number: 1,
            label: 1,
            type: Y
          }), e4.FieldDescriptorProto.create({
            name: "value",
            number: 2,
            label: 1,
            type: I,
            typeName: W
          })],
          options: e4.MessageOptions.create({
            mapEntry: true
          })
        }));
      }
    }
    for (Z = 0; Z < this.oneofsArray.length; ++Z) {
      Q.oneofDecl.push(this._oneofsArray[Z].toDescriptor());
    }
    for (Z = 0; Z < this.nestedArray.length; ++Z) {
      if (this._nestedArray[Z] instanceof Jv) {
        Q.field.push(this._nestedArray[Z].toDescriptor(B));
      } else if (this._nestedArray[Z] instanceof Wv) {
        Q.nestedType.push(this._nestedArray[Z].toDescriptor(B));
      } else if (this._nestedArray[Z] instanceof oP) {
        Q.enumType.push(this._nestedArray[Z].toDescriptor());
      }
    }
    if (this.extensions) {
      for (Z = 0; Z < this.extensions.length; ++Z) {
        Q.extensionRange.push(e4.DescriptorProto.ExtensionRange.create({
          start: this.extensions[Z][0],
          end: this.extensions[Z][1]
        }));
      }
    }
    if (this.reserved) {
      for (Z = 0; Z < this.reserved.length; ++Z) {
        if (typeof this.reserved[Z] === "string") {
          Q.reservedName.push(this.reserved[Z]);
        } else {
          Q.reservedRange.push(e4.DescriptorProto.ReservedRange.create({
            start: this.reserved[Z][0],
            end: this.reserved[Z][1]
          }));
        }
      }
    }
    Q.options = N11(this.options, e4.MessageOptions);
    return Q;
  };
  var L75 = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/;
  Jv.fromDescriptor = function A(B, Q) {
    if (typeof B.length === "number") {
      B = e4.DescriptorProto.decode(B);
    }
    if (typeof B.number !== "number") {
      throw Error("missing field id");
    }
    var Z;
    if (B.typeName && B.typeName.length) {
      Z = B.typeName;
    } else {
      Z = P75(B.type);
    }
    var G;
    switch (B.label) {
      case 1:
        G = undefined;
        break;
      case 2:
        G = "required";
        break;
      case 3:
        G = "repeated";
        break;
      default:
        throw Error("illegal label: " + B.label);
    }
    var Y = B.extendee;
    if (B.extendee !== undefined) {
      Y = Y.length ? Y : undefined;
    }
    var I = new Jv(B.name.length ? B.name : "field" + B.number, B.number, Z, G, Y);
    I.options = q11(B.options, e4.FieldOptions);
    if (B.defaultValue && B.defaultValue.length) {
      var W = B.defaultValue;
      switch (W) {
        case "true":
        case "TRUE":
          W = true;
          break;
        case "false":
        case "FALSE":
          W = false;
          break;
        default:
          var J = L75.exec(W);
          if (J) {
            W = parseInt(W);
          }
          break;
      }
      I.setOption("default", W);
    }
    if (S75(B.type)) {
      if (Q === "proto3") {
        if (B.options && !B.options.packed) {
          I.setOption("packed", false);
        }
      } else if (!B.options || !B.options.packed) {
        I.setOption("packed", false);
      }
    }
    return I;
  };
  Jv.prototype.toDescriptor = function A(B) {
    var Q = e4.FieldDescriptorProto.create({
      name: this.name,
      number: this.id
    });
    if (this.map) {
      Q.type = 11;
      Q.typeName = OV.util.ucFirst(this.name);
      Q.label = 3;
    } else {
      switch (Q.type = aw0(this.type, this.resolve().resolvedType)) {
        case 10:
        case 11:
        case 14:
          Q.typeName = this.resolvedType ? pqB(this.parent, this.resolvedType) : this.type;
          break;
      }
      switch (this.rule) {
        case "repeated":
          Q.label = 3;
          break;
        case "required":
          Q.label = 2;
          break;
        default:
          Q.label = 1;
          break;
      }
    }
    Q.extendee = this.extensionField ? this.extensionField.parent.fullName : this.extend;
    if (this.partOf) {
      if ((Q.oneofIndex = this.parent.oneofsArray.indexOf(this.partOf)) < 0) {
        throw Error("missing oneof");
      }
    }
    if (this.options) {
      Q.options = N11(this.options, e4.FieldOptions);
      if (this.options.default != null) {
        Q.defaultValue = String(this.options.default);
      }
    }
    if (B === "proto3") {
      if (!this.packed) {
        (Q.options ||= e4.FieldOptions.create()).packed = false;
      }
    } else if (this.packed) {
      (Q.options ||= e4.FieldOptions.create()).packed = true;
    }
    return Q;
  };
  var M75 = 0;
  oP.fromDescriptor = function A(B) {
    if (typeof B.length === "number") {
      B = e4.EnumDescriptorProto.decode(B);
    }
    var Q = {};
    if (B.value) {
      for (var Z = 0; Z < B.value.length; ++Z) {
        var G = B.value[Z].name;
        var Y = B.value[Z].number || 0;
        Q[G && G.length ? G : "NAME" + Y] = Y;
      }
    }
    return new oP(B.name && B.name.length ? B.name : "Enum" + M75++, Q, q11(B.options, e4.EnumOptions));
  };
  oP.prototype.toDescriptor = function A() {
    var B = [];
    for (var Q = 0, Z = Object.keys(this.values); Q < Z.length; ++Q) {
      B.push(e4.EnumValueDescriptorProto.create({
        name: Z[Q],
        number: this.values[Z[Q]]
      }));
    }
    return e4.EnumDescriptorProto.create({
      name: this.name,
      value: B,
      options: N11(this.options, e4.EnumOptions)
    });
  };
  var O75 = 0;
  Uv1.fromDescriptor = function A(B) {
    if (typeof B.length === "number") {
      B = e4.OneofDescriptorProto.decode(B);
    }
    return new Uv1(B.name && B.name.length ? B.name : "oneof" + O75++);
  };
  Uv1.prototype.toDescriptor = function A() {
    return e4.OneofDescriptorProto.create({
      name: this.name
    });
  };
  var R75 = 0;
  YY1.fromDescriptor = function A(B) {
    if (typeof B.length === "number") {
      B = e4.ServiceDescriptorProto.decode(B);
    }
    var Q = new YY1(B.name && B.name.length ? B.name : "Service" + R75++, q11(B.options, e4.ServiceOptions));
    if (B.method) {
      for (var Z = 0; Z < B.method.length; ++Z) {
        Q.add(Ev1.fromDescriptor(B.method[Z]));
      }
    }
    return Q;
  };
  YY1.prototype.toDescriptor = function A() {
    var B = [];
    for (var Q = 0; Q < this.methodsArray.length; ++Q) {
      B.push(this._methodsArray[Q].toDescriptor());
    }
    return e4.ServiceDescriptorProto.create({
      name: this.name,
      method: B,
      options: N11(this.options, e4.ServiceOptions)
    });
  };
  var T75 = 0;
  Ev1.fromDescriptor = function A(B) {
    if (typeof B.length === "number") {
      B = e4.MethodDescriptorProto.decode(B);
    }
    return new Ev1(B.name && B.name.length ? B.name : "Method" + T75++, "rpc", B.inputType, B.outputType, Boolean(B.clientStreaming), Boolean(B.serverStreaming), q11(B.options, e4.MethodOptions));
  };
  Ev1.prototype.toDescriptor = function A() {
    return e4.MethodDescriptorProto.create({
      name: this.name,
      inputType: this.resolvedRequestType ? this.resolvedRequestType.fullName : this.requestType,
      outputType: this.resolvedResponseType ? this.resolvedResponseType.fullName : this.responseType,
      clientStreaming: this.requestStream,
      serverStreaming: this.responseStream,
      options: N11(this.options, e4.MethodOptions)
    });
  };
  function P75(A) {
    switch (A) {
      case 1:
        return "double";
      case 2:
        return "float";
      case 3:
        return "int64";
      case 4:
        return "uint64";
      case 5:
        return "int32";
      case 6:
        return "fixed64";
      case 7:
        return "fixed32";
      case 8:
        return "bool";
      case 9:
        return "string";
      case 12:
        return "bytes";
      case 13:
        return "uint32";
      case 15:
        return "sfixed32";
      case 16:
        return "sfixed64";
      case 17:
        return "sint32";
      case 18:
        return "sint64";
    }
    throw Error("illegal type: " + A);
  }
  function S75(A) {
    switch (A) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
      case 8:
      case 13:
      case 14:
      case 15:
      case 16:
      case 17:
      case 18:
        return true;
    }
    return false;
  }
  function aw0(A, B) {
    switch (A) {
      case "double":
        return 1;
      case "float":
        return 2;
      case "int64":
        return 3;
      case "uint64":
        return 4;
      case "int32":
        return 5;
      case "fixed64":
        return 6;
      case "fixed32":
        return 7;
      case "bool":
        return 8;
      case "string":
        return 9;
      case "bytes":
        return 12;
      case "uint32":
        return 13;
      case "sfixed32":
        return 15;
      case "sfixed64":
        return 16;
      case "sint32":
        return 17;
      case "sint64":
        return 18;
    }
    if (B instanceof oP) {
      return 14;
    }
    if (B instanceof Wv) {
      if (B.group) {
        return 10;
      } else {
        return 11;
      }
    }
    throw Error("illegal type: " + A);
  }
  function q11(A, B) {
    if (!A) {
      return;
    }
    var Q = [];
    for (var Z = 0, G, Y, I; Z < B.fieldsArray.length; ++Z) {
      if ((Y = (G = B._fieldsArray[Z]).name) !== "uninterpretedOption") {
        if (A.hasOwnProperty(Y)) {
          I = A[Y];
          if (G.resolvedType instanceof oP && typeof I === "number" && G.resolvedType.valuesById[I] !== undefined) {
            I = G.resolvedType.valuesById[I];
          }
          Q.push(j75(Y), I);
        }
      }
    }
    if (Q.length) {
      return OV.util.toObject(Q);
    } else {
      return undefined;
    }
  }
  function N11(A, B) {
    if (!A) {
      return;
    }
    var Q = [];
    for (var Z = 0, G = Object.keys(A), Y, I; Z < G.length; ++Z) {
      I = A[Y = G[Z]];
      if (Y === "default") {
        continue;
      }
      var W = B.fields[Y];
      if (!W && !(W = B.fields[Y = OV.util.camelCase(Y)])) {
        continue;
      }
      Q.push(Y, I);
    }
    if (Q.length) {
      return B.fromObject(OV.util.toObject(Q));
    } else {
      return undefined;
    }
  }
  function pqB(A, B) {
    var Q = A.fullName.split(".");
    var Z = B.fullName.split(".");
    var G = 0;
    var Y = 0;
    var I = Z.length - 1;
    if (!(A instanceof GY1) && B instanceof cqB) {
      while (G < Q.length && Y < I && Q[G] === Z[Y]) {
        var W = B.lookup(Q[G++], true);
        if (W !== null && W !== B) {
          break;
        }
        ++Y;
      }
    } else {
      for (; G < Q.length && Y < I && Q[G] === Z[Y]; ++Y) {
        ++G;
      }
    }
    return Z.slice(Y).join(".");
  }
  function j75(A) {
    return A.substring(0, 1) + A.substring(1).replace(/([A-Z])(?=[a-z]|$)/g, function (B, Q) {
      return "_" + Q.toLowerCase();
    });
  }
}