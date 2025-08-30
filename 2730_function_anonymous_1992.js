(TV7, zqB) => {
  zqB.exports = W3;
  var dw = $11();
  ((W3.prototype = Object.create(dw.prototype)).constructor = W3).className = "Type";
  var v85 = mw();
  var vw0 = C11();
  var Wv1 = Zv();
  var b85 = Zv1();
  var f85 = Yv1();
  var _w0 = Iv1();
  var xw0 = Ox1();
  var h85 = Lx1();
  var UF = nW();
  var g85 = bw0();
  var u85 = Ow0();
  var m85 = Pw0();
  var HqB = yw0();
  var d85 = kw0();
  function W3(A, B) {
    dw.call(this, A, B);
    this.fields = {};
    this.oneofs = undefined;
    this.extensions = undefined;
    this.reserved = undefined;
    this.group = undefined;
    this._fieldsById = null;
    this._fieldsArray = null;
    this._oneofsArray = null;
    this._ctor = null;
  }
  Object.defineProperties(W3.prototype, {
    fieldsById: {
      get: function () {
        if (this._fieldsById) {
          return this._fieldsById;
        }
        this._fieldsById = {};
        for (var A = Object.keys(this.fields), B = 0; B < A.length; ++B) {
          var Q = this.fields[A[B]];
          var Z = Q.id;
          if (this._fieldsById[Z]) {
            throw Error("duplicate id " + Z + " in " + this);
          }
          this._fieldsById[Z] = Q;
        }
        return this._fieldsById;
      }
    },
    fieldsArray: {
      get: function () {
        return this._fieldsArray ||= UF.toArray(this.fields);
      }
    },
    oneofsArray: {
      get: function () {
        return this._oneofsArray ||= UF.toArray(this.oneofs);
      }
    },
    ctor: {
      get: function () {
        return this._ctor || (this.ctor = W3.generateConstructor(this)());
      },
      set: function (A) {
        var B = A.prototype;
        if (!(B instanceof _w0)) {
          (A.prototype = new _w0()).constructor = A;
          UF.merge(A.prototype, B);
        }
        A.$type = A.prototype.$type = this;
        UF.merge(A, _w0, true);
        this._ctor = A;
        var Q = 0;
        for (; Q < this.fieldsArray.length; ++Q) {
          this._fieldsArray[Q].resolve();
        }
        var Z = {};
        for (Q = 0; Q < this.oneofsArray.length; ++Q) {
          Z[this._oneofsArray[Q].resolve().name] = {
            get: UF.oneOfGetter(this._oneofsArray[Q].oneof),
            set: UF.oneOfSetter(this._oneofsArray[Q].oneof)
          };
        }
        if (Q) {
          Object.defineProperties(A.prototype, Z);
        }
      }
    }
  });
  W3.generateConstructor = function A(B) {
    var Q = UF.codegen(["p"], B.name);
    for (var Z = 0, G; Z < B.fieldsArray.length; ++Z) {
      if ((G = B._fieldsArray[Z]).map) {
        Q("this%s={}", UF.safeProp(G.name));
      } else if (G.repeated) {
        Q("this%s=[]", UF.safeProp(G.name));
      }
    }
    return Q("if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)")("this[ks[i]]=p[ks[i]]");
  };
  function Jv1(A) {
    A._fieldsById = A._fieldsArray = A._oneofsArray = null;
    delete A.encode;
    delete A.decode;
    delete A.verify;
    return A;
  }
  W3.fromJSON = function A(B, Q) {
    var Z = new W3(B, Q.options);
    Z.extensions = Q.extensions;
    Z.reserved = Q.reserved;
    var G = Object.keys(Q.fields);
    var Y = 0;
    for (; Y < G.length; ++Y) {
      Z.add((typeof Q.fields[G[Y]].keyType !== "undefined" ? b85.fromJSON : Wv1.fromJSON)(G[Y], Q.fields[G[Y]]));
    }
    if (Q.oneofs) {
      G = Object.keys(Q.oneofs);
      Y = 0;
      for (; Y < G.length; ++Y) {
        Z.add(vw0.fromJSON(G[Y], Q.oneofs[G[Y]]));
      }
    }
    if (Q.nested) {
      G = Object.keys(Q.nested);
      Y = 0;
      for (; Y < G.length; ++Y) {
        var I = Q.nested[G[Y]];
        Z.add((I.id !== undefined ? Wv1.fromJSON : I.fields !== undefined ? W3.fromJSON : I.values !== undefined ? v85.fromJSON : I.methods !== undefined ? f85.fromJSON : dw.fromJSON)(G[Y], I));
      }
    }
    if (Q.extensions && Q.extensions.length) {
      Z.extensions = Q.extensions;
    }
    if (Q.reserved && Q.reserved.length) {
      Z.reserved = Q.reserved;
    }
    if (Q.group) {
      Z.group = true;
    }
    if (Q.comment) {
      Z.comment = Q.comment;
    }
    return Z;
  };
  W3.prototype.toJSON = function A(B) {
    var Q = dw.prototype.toJSON.call(this, B);
    var Z = B ? Boolean(B.keepComments) : false;
    return UF.toObject(["options", Q && Q.options || undefined, "oneofs", dw.arrayToJSON(this.oneofsArray, B), "fields", dw.arrayToJSON(this.fieldsArray.filter(function (G) {
      return !G.declaringField;
    }), B) || {}, "extensions", this.extensions && this.extensions.length ? this.extensions : undefined, "reserved", this.reserved && this.reserved.length ? this.reserved : undefined, "group", this.group || undefined, "nested", Q && Q.nested || undefined, "comment", Z ? this.comment : undefined]);
  };
  W3.prototype.resolveAll = function A() {
    var B = this.fieldsArray;
    var Q = 0;
    while (Q < B.length) {
      B[Q++].resolve();
    }
    var Z = this.oneofsArray;
    Q = 0;
    while (Q < Z.length) {
      Z[Q++].resolve();
    }
    return dw.prototype.resolveAll.call(this);
  };
  W3.prototype.get = function A(B) {
    return this.fields[B] || this.oneofs && this.oneofs[B] || this.nested && this.nested[B] || null;
  };
  W3.prototype.add = function A(B) {
    if (this.get(B.name)) {
      throw Error("duplicate name '" + B.name + "' in " + this);
    }
    if (B instanceof Wv1 && B.extend === undefined) {
      if (this._fieldsById ? this._fieldsById[B.id] : this.fieldsById[B.id]) {
        throw Error("duplicate id " + B.id + " in " + this);
      }
      if (this.isReservedId(B.id)) {
        throw Error("id " + B.id + " is reserved in " + this);
      }
      if (this.isReservedName(B.name)) {
        throw Error("name '" + B.name + "' is reserved in " + this);
      }
      if (B.parent) {
        B.parent.remove(B);
      }
      this.fields[B.name] = B;
      B.message = this;
      B.onAdd(this);
      return Jv1(this);
    }
    if (B instanceof vw0) {
      if (!this.oneofs) {
        this.oneofs = {};
      }
      this.oneofs[B.name] = B;
      B.onAdd(this);
      return Jv1(this);
    }
    return dw.prototype.add.call(this, B);
  };
  W3.prototype.remove = function A(B) {
    if (B instanceof Wv1 && B.extend === undefined) {
      if (!this.fields || this.fields[B.name] !== B) {
        throw Error(B + " is not a member of " + this);
      }
      delete this.fields[B.name];
      B.parent = null;
      B.onRemove(this);
      return Jv1(this);
    }
    if (B instanceof vw0) {
      if (!this.oneofs || this.oneofs[B.name] !== B) {
        throw Error(B + " is not a member of " + this);
      }
      delete this.oneofs[B.name];
      B.parent = null;
      B.onRemove(this);
      return Jv1(this);
    }
    return dw.prototype.remove.call(this, B);
  };
  W3.prototype.isReservedId = function A(B) {
    return dw.isReservedId(this.reserved, B);
  };
  W3.prototype.isReservedName = function A(B) {
    return dw.isReservedName(this.reserved, B);
  };
  W3.prototype.create = function A(B) {
    return new this.ctor(B);
  };
  W3.prototype.setup = function A() {
    var B = this.fullName;
    var Q = [];
    for (var Z = 0; Z < this.fieldsArray.length; ++Z) {
      Q.push(this._fieldsArray[Z].resolve().resolvedType);
    }
    this.encode = g85(this)({
      Writer: h85,
      types: Q,
      util: UF
    });
    this.decode = u85(this)({
      Reader: xw0,
      types: Q,
      util: UF
    });
    this.verify = m85(this)({
      types: Q,
      util: UF
    });
    this.fromObject = HqB.fromObject(this)({
      types: Q,
      util: UF
    });
    this.toObject = HqB.toObject(this)({
      types: Q,
      util: UF
    });
    var G = d85[B];
    if (G) {
      var Y = Object.create(this);
      Y.fromObject = this.fromObject;
      this.fromObject = G.fromObject.bind(Y);
      Y.toObject = this.toObject;
      this.toObject = G.toObject.bind(Y);
    }
    return this;
  };
  W3.prototype.encode = function A(B, Q) {
    return this.setup().encode(B, Q);
  };
  W3.prototype.encodeDelimited = function A(B, Q) {
    return this.encode(B, Q && Q.len ? Q.fork() : Q).ldelim();
  };
  W3.prototype.decode = function A(B, Q) {
    return this.setup().decode(B, Q);
  };
  W3.prototype.decodeDelimited = function A(B) {
    if (!(B instanceof xw0)) {
      B = xw0.create(B);
    }
    return this.decode(B, B.uint32());
  };
  W3.prototype.verify = function A(B) {
    return this.setup().verify(B);
  };
  W3.prototype.fromObject = function A(B) {
    return this.setup().fromObject(B);
  };
  W3.prototype.toObject = function A(B, Q) {
    return this.setup().toObject(B, Q);
  };
  W3.d = function A(B) {
    return function Q(Z) {
      UF.decorateType(Z, B);
    };
  };
}