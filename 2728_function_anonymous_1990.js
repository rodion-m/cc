VqB => {
  var FqB = VqB;
  var QY1 = mw();
  var xM = nW();
  function Sw0(A, B, Q, Z) {
    var G = false;
    if (B.resolvedType) {
      if (B.resolvedType instanceof QY1) {
        A("switch(d%s){", Z);
        var Y = B.resolvedType.values;
        for (var I = Object.keys(Y), W = 0; W < I.length; ++W) {
          if (Y[I[W]] === B.typeDefault && !G) {
            A("default:")("if(typeof(d%s)===\"number\"){m%s=d%s;break}", Z, Z, Z);
            if (!B.repeated) {
              A("break");
            }
            G = true;
          }
          A("case%j:", I[W])("case %i:", Y[I[W]])("m%s=%j", Z, Y[I[W]])("break");
        }
        A("}");
      } else {
        A("if(typeof d%s!==\"object\")", Z)("throw TypeError(%j)", B.fullName + ": object expected")("m%s=types[%i].fromObject(d%s)", Z, Q, Z);
      }
    } else {
      var J = false;
      switch (B.type) {
        case "double":
        case "float":
          A("m%s=Number(d%s)", Z, Z);
          break;
        case "uint32":
        case "fixed32":
          A("m%s=d%s>>>0", Z, Z);
          break;
        case "int32":
        case "sint32":
        case "sfixed32":
          A("m%s=d%s|0", Z, Z);
          break;
        case "uint64":
          J = true;
        case "int64":
        case "sint64":
        case "fixed64":
        case "sfixed64":
          A("if(util.Long)")("(m%s=util.Long.fromValue(d%s)).unsigned=%j", Z, Z, J)("else if(typeof d%s===\"string\")", Z)("m%s=parseInt(d%s,10)", Z, Z)("else if(typeof d%s===\"number\")", Z)("m%s=d%s", Z, Z)("else if(typeof d%s===\"object\")", Z)("m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)", Z, Z, Z, J ? "true" : "");
          break;
        case "bytes":
          A("if(typeof d%s===\"string\")", Z)("util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)", Z, Z, Z)("else if(d%s.length >= 0)", Z)("m%s=d%s", Z, Z);
          break;
        case "string":
          A("m%s=String(d%s)", Z, Z);
          break;
        case "bool":
          A("m%s=Boolean(d%s)", Z, Z);
          break;
      }
    }
    return A;
  }
  FqB.fromObject = function A(B) {
    var Q = B.fieldsArray;
    var Z = xM.codegen(["d"], B.name + "$fromObject")("if(d instanceof this.ctor)")("return d");
    if (!Q.length) {
      return Z("return new this.ctor");
    }
    Z("var m=new this.ctor");
    for (var G = 0; G < Q.length; ++G) {
      var Y = Q[G].resolve();
      var I = xM.safeProp(Y.name);
      if (Y.map) {
        Z("if(d%s){", I)("if(typeof d%s!==\"object\")", I)("throw TypeError(%j)", Y.fullName + ": object expected")("m%s={}", I)("for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){", I);
        Sw0(Z, Y, G, I + "[ks[i]]")("}")("}");
      } else if (Y.repeated) {
        Z("if(d%s){", I)("if(!Array.isArray(d%s))", I)("throw TypeError(%j)", Y.fullName + ": array expected")("m%s=[]", I)("for(var i=0;i<d%s.length;++i){", I);
        Sw0(Z, Y, G, I + "[i]")("}")("}");
      } else {
        if (!(Y.resolvedType instanceof QY1)) {
          Z("if(d%s!=null){", I);
        }
        Sw0(Z, Y, G, I);
        if (!(Y.resolvedType instanceof QY1)) {
          Z("}");
        }
      }
    }
    return Z("return m");
  };
  function jw0(A, B, Q, Z) {
    if (B.resolvedType) {
      if (B.resolvedType instanceof QY1) {
        A("d%s=o.enums===String?(types[%i].values[m%s]===undefined?m%s:types[%i].values[m%s]):m%s", Z, Q, Z, Z, Q, Z, Z);
      } else {
        A("d%s=types[%i].toObject(m%s,o)", Z, Q, Z);
      }
    } else {
      var G = false;
      switch (B.type) {
        case "double":
        case "float":
          A("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", Z, Z, Z, Z);
          break;
        case "uint64":
          G = true;
        case "int64":
        case "sint64":
        case "fixed64":
        case "sfixed64":
          A("if(typeof m%s===\"number\")", Z)("d%s=o.longs===String?String(m%s):m%s", Z, Z, Z)("else")("d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s", Z, Z, Z, Z, G ? "true" : "", Z);
          break;
        case "bytes":
          A("d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s", Z, Z, Z, Z, Z);
          break;
        default:
          A("d%s=m%s", Z, Z);
          break;
      }
    }
    return A;
  }
  FqB.toObject = function A(B) {
    var Q = B.fieldsArray.slice().sort(xM.compareFieldsById);
    if (!Q.length) {
      return xM.codegen()("return {}");
    }
    var Z = xM.codegen(["m", "o"], B.name + "$toObject")("if(!o)")("o={}")("var d={}");
    var G = [];
    var Y = [];
    var I = [];
    var W = 0;
    for (; W < Q.length; ++W) {
      if (!Q[W].partOf) {
        (Q[W].resolve().repeated ? G : Q[W].map ? Y : I).push(Q[W]);
      }
    }
    if (G.length) {
      Z("if(o.arrays||o.defaults){");
      for (W = 0; W < G.length; ++W) {
        Z("d%s=[]", xM.safeProp(G[W].name));
      }
      Z("}");
    }
    if (Y.length) {
      Z("if(o.objects||o.defaults){");
      for (W = 0; W < Y.length; ++W) {
        Z("d%s={}", xM.safeProp(Y[W].name));
      }
      Z("}");
    }
    if (I.length) {
      Z("if(o.defaults){");
      for (W = 0; W < I.length; ++W) {
        var J = I[W];
        var X = xM.safeProp(J.name);
        if (J.resolvedType instanceof QY1) {
          Z("d%s=o.enums===String?%j:%j", X, J.resolvedType.valuesById[J.typeDefault], J.typeDefault);
        } else if (J.long) {
          Z("if(util.Long){")("var n=new util.Long(%i,%i,%j)", J.typeDefault.low, J.typeDefault.high, J.typeDefault.unsigned)("d%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():n", X)("}else")("d%s=o.longs===String?%j:%i", X, J.typeDefault.toString(), J.typeDefault.toNumber());
        } else if (J.bytes) {
          var F = "[" + Array.prototype.slice.call(J.typeDefault).join(",") + "]";
          Z("if(o.bytes===String)d%s=%j", X, String.fromCharCode.apply(String, J.typeDefault))("else{")("d%s=%s", X, F)("if(o.bytes!==Array)d%s=util.newBuffer(d%s)", X, X)("}");
        } else {
          Z("d%s=%j", X, J.typeDefault);
        }
      }
      Z("}");
    }
    var V = false;
    for (W = 0; W < Q.length; ++W) {
      var J = Q[W];
      var K = B._fieldsArray.indexOf(J);
      var X = xM.safeProp(J.name);
      if (J.map) {
        if (!V) {
          V = true;
          Z("var ks2");
        }
        Z("if(m%s&&(ks2=Object.keys(m%s)).length){", X, X)("d%s={}", X)("for(var j=0;j<ks2.length;++j){");
        jw0(Z, J, K, X + "[ks2[j]]")("}");
      } else if (J.repeated) {
        Z("if(m%s&&m%s.length){", X, X)("d%s=[]", X)("for(var j=0;j<m%s.length;++j){", X);
        jw0(Z, J, K, X + "[j]")("}");
      } else {
        Z("if(m%s!=null&&m.hasOwnProperty(%j)){", X, J.name);
        jw0(Z, J, K, X);
        if (J.partOf) {
          Z("if(o.oneofs)")("d%s=%j", xM.safeProp(J.partOf.name), J.name);
        }
      }
      Z("}");
    }
    return Z("return d");
  };
}