(jV7, NqB) => {
  NqB.exports = QD;
  QD.className = "ReflectionObject";
  var Hv1 = nW();
  var zv1;
  function QD(A, B) {
    if (!Hv1.isString(A)) {
      throw TypeError("name must be a string");
    }
    if (B && !Hv1.isObject(B)) {
      throw TypeError("options must be an object");
    }
    this.options = B;
    this.parsedOptions = null;
    this.name = A;
    this.parent = null;
    this.resolved = false;
    this.comment = null;
    this.filename = null;
  }
  Object.defineProperties(QD.prototype, {
    root: {
      get: function () {
        var A = this;
        while (A.parent !== null) {
          A = A.parent;
        }
        return A;
      }
    },
    fullName: {
      get: function () {
        var A = [this.name];
        var B = this.parent;
        while (B) {
          A.unshift(B.name);
          B = B.parent;
        }
        return A.join(".");
      }
    }
  });
  QD.prototype.toJSON = function A() {
    throw Error();
  };
  QD.prototype.onAdd = function A(B) {
    if (this.parent && this.parent !== B) {
      this.parent.remove(this);
    }
    this.parent = B;
    this.resolved = false;
    var Q = B.root;
    if (Q instanceof zv1) {
      Q._handleAdd(this);
    }
  };
  QD.prototype.onRemove = function A(B) {
    var Q = B.root;
    if (Q instanceof zv1) {
      Q._handleRemove(this);
    }
    this.parent = null;
    this.resolved = false;
  };
  QD.prototype.resolve = function A() {
    if (this.resolved) {
      return this;
    }
    if (this.root instanceof zv1) {
      this.resolved = true;
    }
    return this;
  };
  QD.prototype.getOption = function A(B) {
    if (this.options) {
      return this.options[B];
    }
    return;
  };
  QD.prototype.setOption = function A(B, Q, Z) {
    if (!Z || !this.options || this.options[B] === undefined) {
      (this.options ||= {})[B] = Q;
    }
    return this;
  };
  QD.prototype.setParsedOption = function A(B, Q, Z) {
    if (!this.parsedOptions) {
      this.parsedOptions = [];
    }
    var G = this.parsedOptions;
    if (Z) {
      var Y = G.find(function (J) {
        return Object.prototype.hasOwnProperty.call(J, B);
      });
      if (Y) {
        var I = Y[B];
        Hv1.setProperty(I, Z, Q);
      } else {
        Y = {};
        Y[B] = Hv1.setProperty({}, Z, Q);
        G.push(Y);
      }
    } else {
      var W = {
        [B]: Q
      };
      G.push(W);
    }
    return this;
  };
  QD.prototype.setOptions = function A(B, Q) {
    if (B) {
      for (var Z = Object.keys(B), G = 0; G < Z.length; ++G) {
        this.setOption(Z[G], B[Z[G]], Q);
      }
    }
    return this;
  };
  QD.prototype.toString = function A() {
    var B = this.constructor.className;
    var Q = this.fullName;
    if (Q.length) {
      return B + " " + Q;
    }
    return B;
  };
  QD._configure = function (A) {
    zv1 = A;
  };
}