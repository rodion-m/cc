VI => {
  var re2 = VI && VI.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    Object.defineProperty(A, Z, {
      enumerable: true,
      get: function () {
        return B[Q];
      }
    });
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var hP6 = VI && VI.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var oe2 = VI && VI.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          re2(B, A, Q);
        }
      }
    }
    hP6(B, A);
    return B;
  };
  var gP6 = VI && VI.__exportStar || function (A, B) {
    for (var Q in A) {
      if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) {
        re2(B, A, Q);
      }
    }
  };
  var uP6 = VI && VI.__importDefault || function (A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  };
  Object.defineProperty(VI, "__esModule", {
    value: true
  });
  VI.supportsLanguage = VI.listLanguages = VI.highlight = undefined;
  var Vy1 = oe2(Sr1());
  var mP6 = oe2(ze2());
  var dP6 = uP6(Le2());
  var Fy1 = nH0();
  function aH0(A, B = {}, Q) {
    switch (A.type) {
      case "text":
        {
          var Z = A.data;
          if (Q === undefined) {
            return (B.default || Fy1.DEFAULT_THEME.default || Fy1.plain)(Z);
          }
          return Z;
        }
      case "tag":
        {
          var G = /hljs-(\w+)/.exec(A.attribs.class);
          if (G) {
            var Y = G[1];
            var I = A.childNodes.map(function (W) {
              return aH0(W, B, Y);
            }).join("");
            return (B[Y] || Fy1.DEFAULT_THEME[Y] || Fy1.plain)(I);
          }
          return A.childNodes.map(function (W) {
            return aH0(W, B);
          }).join("");
        }
    }
    throw new Error("Invalid node type " + A.type);
  }
  function cP6(A, B = {}) {
    var Q = mP6.parseFragment(A, {
      treeAdapter: dP6.default
    });
    return Q.childNodes.map(function (Z) {
      return aH0(Z, B);
    }).join("");
  }
  function te2(A, B = {}) {
    var Q;
    if (B.language) {
      Q = Vy1.highlight(A, {
        language: B.language,
        ignoreIllegals: B.ignoreIllegals
      }).value;
    } else {
      Q = Vy1.highlightAuto(A, B.languageSubset).value;
    }
    return cP6(Q, B.theme);
  }
  VI.highlight = te2;
  function lP6() {
    return Vy1.listLanguages();
  }
  VI.listLanguages = lP6;
  function pP6(A) {
    return !!Vy1.getLanguage(A);
  }
  VI.supportsLanguage = pP6;
  VI.default = te2;
  gP6(nH0(), VI);
}