(nb7, SfB) => {
  var {
    parse: Ew5
  } = MfB();
  SfB.exports = function (A) {
    let B = new PfB(A);
    return new Proxy(B, {
      get: function (Z, G) {
        if (G in Z) {
          return Z[G];
        } else {
          return Z.getPropertyValue(OfB(G));
        }
      },
      has: function (Z, G) {
        return true;
      },
      set: function (Z, G, Y) {
        if (G in Z) {
          Z[G] = Y;
        } else {
          Z.setProperty(OfB(G), Y ?? undefined);
        }
        return true;
      }
    });
  };
  function OfB(A) {
    return A.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  }
  function PfB(A) {
    this._element = A;
  }
  var RfB = "!important";
  function TfB(A) {
    let B = {
      property: {},
      priority: {}
    };
    if (!A) {
      return B;
    }
    let Q = Ew5(A);
    if (Q.length < 2) {
      return B;
    }
    for (let Z = 0; Z < Q.length; Z += 2) {
      let G = Q[Z];
      let Y = Q[Z + 1];
      if (Y.endsWith(RfB)) {
        B.priority[G] = "important";
        Y = Y.slice(0, -RfB.length).trim();
      }
      B.property[G] = Y;
    }
    return B;
  }
  var l01 = {};
  PfB.prototype = Object.create(Object.prototype, {
    _parsed: {
      get: function () {
        if (!this._parsedStyles || this.cssText !== this._lastParsedText) {
          var A = this.cssText;
          this._parsedStyles = TfB(A);
          this._lastParsedText = A;
          delete this._names;
        }
        return this._parsedStyles;
      }
    },
    _serialize: {
      value: function () {
        var A = this._parsed;
        var B = "";
        for (var Q in A.property) {
          if (B) {
            B += " ";
          }
          B += Q + ": " + A.property[Q];
          if (A.priority[Q]) {
            B += " !" + A.priority[Q];
          }
          B += ";";
        }
        this.cssText = B;
        this._lastParsedText = B;
        delete this._names;
      }
    },
    cssText: {
      get: function () {
        return this._element.getAttribute("style");
      },
      set: function (A) {
        this._element.setAttribute("style", A);
      }
    },
    length: {
      get: function () {
        if (!this._names) {
          this._names = Object.getOwnPropertyNames(this._parsed.property);
        }
        return this._names.length;
      }
    },
    item: {
      value: function (A) {
        if (!this._names) {
          this._names = Object.getOwnPropertyNames(this._parsed.property);
        }
        return this._names[A];
      }
    },
    getPropertyValue: {
      value: function (A) {
        A = A.toLowerCase();
        return this._parsed.property[A] || "";
      }
    },
    getPropertyPriority: {
      value: function (A) {
        A = A.toLowerCase();
        return this._parsed.priority[A] || "";
      }
    },
    setProperty: {
      value: function (A, B, Q) {
        A = A.toLowerCase();
        if (B === null || B === undefined) {
          B = "";
        }
        if (Q === null || Q === undefined) {
          Q = "";
        }
        if (B !== l01) {
          B = "" + B;
        }
        B = B.trim();
        if (B === "") {
          this.removeProperty(A);
          return;
        }
        if (Q !== "" && Q !== l01 && !/^important$/i.test(Q)) {
          return;
        }
        var Z = this._parsed;
        if (B === l01) {
          if (!Z.property[A]) {
            return;
          }
          if (Q !== "") {
            Z.priority[A] = "important";
          } else {
            delete Z.priority[A];
          }
        } else {
          if (B.indexOf(";") !== -1) {
            return;
          }
          var G = TfB(A + ":" + B);
          if (Object.getOwnPropertyNames(G.property).length === 0) {
            return;
          }
          if (Object.getOwnPropertyNames(G.priority).length !== 0) {
            return;
          }
          for (var Y in G.property) {
            Z.property[Y] = G.property[Y];
            if (Q === l01) {
              continue;
            } else if (Q !== "") {
              Z.priority[Y] = "important";
            } else if (Z.priority[Y]) {
              delete Z.priority[Y];
            }
          }
        }
        this._serialize();
      }
    },
    setPropertyValue: {
      value: function (A, B) {
        return this.setProperty(A, B, l01);
      }
    },
    setPropertyPriority: {
      value: function (A, B) {
        return this.setProperty(A, l01, B);
      }
    },
    removeProperty: {
      value: function (A) {
        A = A.toLowerCase();
        var B = this._parsed;
        if (A in B.property) {
          delete B.property[A];
          delete B.priority[A];
          this._serialize();
        }
      }
    }
  });
}