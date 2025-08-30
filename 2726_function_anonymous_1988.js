(LV7, JqB) => {
  JqB.exports = S85;
  var T85 = mw();
  var sP = lm();
  var WqB = nW();
  function P85(A) {
    return "missing required '" + A.name + "'";
  }
  function S85(A) {
    var B = WqB.codegen(["r", "l"], A.name + "$decode")("if(!(r instanceof Reader))")("r=Reader.create(r)")("var c=l===undefined?r.len:r.pos+l,m=new this.ctor" + (A.fieldsArray.filter(function (W) {
      return W.map;
    }).length ? ",k,value" : ""))("while(r.pos<c){")("var t=r.uint32()");
    if (A.group) {
      B("if((t&7)===4)")("break");
    }
    B("switch(t>>>3){");
    var Q = 0;
    for (; Q < A.fieldsArray.length; ++Q) {
      var Z = A._fieldsArray[Q].resolve();
      var G = Z.resolvedType instanceof T85 ? "int32" : Z.type;
      var Y = "m" + WqB.safeProp(Z.name);
      B("case %i: {", Z.id);
      if (Z.map) {
        B("if(%s===util.emptyObject)", Y)("%s={}", Y)("var c2 = r.uint32()+r.pos");
        if (sP.defaults[Z.keyType] !== undefined) {
          B("k=%j", sP.defaults[Z.keyType]);
        } else {
          B("k=null");
        }
        if (sP.defaults[G] !== undefined) {
          B("value=%j", sP.defaults[G]);
        } else {
          B("value=null");
        }
        B("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")("case 1: k=r.%s(); break", Z.keyType)("case 2:");
        if (sP.basic[G] === undefined) {
          B("value=types[%i].decode(r,r.uint32())", Q);
        } else {
          B("value=r.%s()", G);
        }
        B("break")("default:")("r.skipType(tag2&7)")("break")("}")("}");
        if (sP.long[Z.keyType] !== undefined) {
          B("%s[typeof k===\"object\"?util.longToHash(k):k]=value", Y);
        } else {
          B("%s[k]=value", Y);
        }
      } else if (Z.repeated) {
        B("if(!(%s&&%s.length))", Y, Y)("%s=[]", Y);
        if (sP.packed[G] !== undefined) {
          B("if((t&7)===2){")("var c2=r.uint32()+r.pos")("while(r.pos<c2)")("%s.push(r.%s())", Y, G)("}else");
        }
        if (sP.basic[G] === undefined) {
          B(Z.resolvedType.group ? "%s.push(types[%i].decode(r))" : "%s.push(types[%i].decode(r,r.uint32()))", Y, Q);
        } else {
          B("%s.push(r.%s())", Y, G);
        }
      } else if (sP.basic[G] === undefined) {
        B(Z.resolvedType.group ? "%s=types[%i].decode(r)" : "%s=types[%i].decode(r,r.uint32())", Y, Q);
      } else {
        B("%s=r.%s()", Y, G);
      }
      B("break")("}");
    }
    B("default:")("r.skipType(t&7)")("break")("}")("}");
    for (Q = 0; Q < A._fieldsArray.length; ++Q) {
      var I = A._fieldsArray[Q];
      if (I.required) {
        B("if(!m.hasOwnProperty(%j))", I.name)("throw util.ProtocolError(%j,{instance:m})", P85(I));
      }
    }
    return B("return m");
  }
}