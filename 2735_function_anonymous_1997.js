(kV7, TqB) => {
  TqB.exports = s85;
  var a85 = mw();
  var mw0 = lm();
  var dw0 = nW();
  function RqB(A, B, Q, Z) {
    if (B.resolvedType.group) {
      return A("types[%i].encode(%s,w.uint32(%i)).uint32(%i)", Q, Z, (B.id << 3 | 3) >>> 0, (B.id << 3 | 4) >>> 0);
    } else {
      return A("types[%i].encode(%s,w.uint32(%i).fork()).ldelim()", Q, Z, (B.id << 3 | 2) >>> 0);
    }
  }
  function s85(A) {
    var B = dw0.codegen(["m", "w"], A.name + "$encode")("if(!w)")("w=Writer.create()");
    var Q;
    var Z;
    var G = A.fieldsArray.slice().sort(dw0.compareFieldsById);
    for (var Q = 0; Q < G.length; ++Q) {
      var Y = G[Q].resolve();
      var I = A._fieldsArray.indexOf(Y);
      var W = Y.resolvedType instanceof a85 ? "int32" : Y.type;
      var J = mw0.basic[W];
      Z = "m" + dw0.safeProp(Y.name);
      if (Y.map) {
        B("if(%s!=null&&Object.hasOwnProperty.call(m,%j)){", Z, Y.name)("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", Z)("w.uint32(%i).fork().uint32(%i).%s(ks[i])", (Y.id << 3 | 2) >>> 0, mw0.mapKey[Y.keyType] | 8, Y.keyType);
        if (J === undefined) {
          B("types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()", I, Z);
        } else {
          B(".uint32(%i).%s(%s[ks[i]]).ldelim()", J | 16, W, Z);
        }
        B("}")("}");
      } else if (Y.repeated) {
        B("if(%s!=null&&%s.length){", Z, Z);
        if (Y.packed && mw0.packed[W] !== undefined) {
          B("w.uint32(%i).fork()", (Y.id << 3 | 2) >>> 0)("for(var i=0;i<%s.length;++i)", Z)("w.%s(%s[i])", W, Z)("w.ldelim()");
        } else {
          B("for(var i=0;i<%s.length;++i)", Z);
          if (J === undefined) {
            RqB(B, Y, I, Z + "[i]");
          } else {
            B("w.uint32(%i).%s(%s[i])", (Y.id << 3 | J) >>> 0, W, Z);
          }
        }
        B("}");
      } else {
        if (Y.optional) {
          B("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", Z, Y.name);
        }
        if (J === undefined) {
          RqB(B, Y, I, Z);
        } else {
          B("w.uint32(%i).%s(%s)", (Y.id << 3 | J) >>> 0, W, Z);
        }
      }
    }
    return B("return w");
  }
}