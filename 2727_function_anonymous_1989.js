(MV7, XqB) => {
  XqB.exports = k85;
  var j85 = mw();
  var Rw0 = nW();
  function JE(A, B) {
    return A.name + ": " + B + (A.repeated && B !== "array" ? "[]" : A.map && B !== "object" ? "{k:" + A.keyType + "}" : "") + " expected";
  }
  function Tw0(A, B, Q, Z) {
    if (B.resolvedType) {
      if (B.resolvedType instanceof j85) {
        A("switch(%s){", Z)("default:")("return%j", JE(B, "enum value"));
        for (var G = Object.keys(B.resolvedType.values), Y = 0; Y < G.length; ++Y) {
          A("case %i:", B.resolvedType.values[G[Y]]);
        }
        A("break")("}");
      } else {
        A("{")("var e=types[%i].verify(%s);", Q, Z)("if(e)")("return%j+e", B.name + ".")("}");
      }
    } else {
      switch (B.type) {
        case "int32":
        case "uint32":
        case "sint32":
        case "fixed32":
        case "sfixed32":
          A("if(!util.isInteger(%s))", Z)("return%j", JE(B, "integer"));
          break;
        case "int64":
        case "uint64":
        case "sint64":
        case "fixed64":
        case "sfixed64":
          A("if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))", Z, Z, Z, Z)("return%j", JE(B, "integer|Long"));
          break;
        case "float":
        case "double":
          A("if(typeof %s!==\"number\")", Z)("return%j", JE(B, "number"));
          break;
        case "bool":
          A("if(typeof %s!==\"boolean\")", Z)("return%j", JE(B, "boolean"));
          break;
        case "string":
          A("if(!util.isString(%s))", Z)("return%j", JE(B, "string"));
          break;
        case "bytes":
          A("if(!(%s&&typeof %s.length===\"number\"||util.isString(%s)))", Z, Z, Z)("return%j", JE(B, "buffer"));
          break;
      }
    }
    return A;
  }
  function y85(A, B, Q) {
    switch (B.keyType) {
      case "int32":
      case "uint32":
      case "sint32":
      case "fixed32":
      case "sfixed32":
        A("if(!util.key32Re.test(%s))", Q)("return%j", JE(B, "integer key"));
        break;
      case "int64":
      case "uint64":
      case "sint64":
      case "fixed64":
      case "sfixed64":
        A("if(!util.key64Re.test(%s))", Q)("return%j", JE(B, "integer|Long key"));
        break;
      case "bool":
        A("if(!util.key2Re.test(%s))", Q)("return%j", JE(B, "boolean key"));
        break;
    }
    return A;
  }
  function k85(A) {
    var B = Rw0.codegen(["m"], A.name + "$verify")("if(typeof m!==\"object\"||m===null)")("return%j", "object expected");
    var Q = A.oneofsArray;
    var Z = {};
    if (Q.length) {
      B("var p={}");
    }
    for (var G = 0; G < A.fieldsArray.length; ++G) {
      var Y = A._fieldsArray[G].resolve();
      var I = "m" + Rw0.safeProp(Y.name);
      if (Y.optional) {
        B("if(%s!=null&&m.hasOwnProperty(%j)){", I, Y.name);
      }
      if (Y.map) {
        B("if(!util.isObject(%s))", I)("return%j", JE(Y, "object"))("var k=Object.keys(%s)", I)("for(var i=0;i<k.length;++i){");
        y85(B, Y, "k[i]");
        Tw0(B, Y, G, I + "[k[i]]")("}");
      } else if (Y.repeated) {
        B("if(!Array.isArray(%s))", I)("return%j", JE(Y, "array"))("for(var i=0;i<%s.length;++i){", I);
        Tw0(B, Y, G, I + "[i]")("}");
      } else {
        if (Y.partOf) {
          var W = Rw0.safeProp(Y.partOf.name);
          if (Z[Y.partOf.name] === 1) {
            B("if(p%s===1)", W)("return%j", Y.partOf.name + ": multiple values");
          }
          Z[Y.partOf.name] = 1;
          B("p%s=1", W);
        }
        Tw0(B, Y, G, I);
      }
      if (Y.optional) {
        B("}");
      }
    }
    return B("return null");
  }
}