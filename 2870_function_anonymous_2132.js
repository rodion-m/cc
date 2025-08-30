TC5 => {
  var VI1 = QI1().NAMESPACE;
  var mM0 = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
  var hkB = new RegExp("[\\-\\.0-9" + mM0.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]");
  var gkB = new RegExp("^" + mM0.source + hkB.source + "*(?::" + mM0.source + hkB.source + "*)?$");
  var JI1 = 0;
  var bv = 1;
  var $01 = 2;
  var XI1 = 3;
  var w01 = 4;
  var q01 = 5;
  var FI1 = 6;
  var wf1 = 7;
  function N01(A, B) {
    this.message = A;
    this.locator = B;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, N01);
    }
  }
  N01.prototype = new Error();
  N01.prototype.name = N01.name;
  function dkB() {}
  dkB.prototype = {
    parse: function (A, B, Q) {
      var Z = this.domBuilder;
      Z.startDocument();
      ckB(B, B = {});
      wC5(A, B, Q, Z, this.errorHandler);
      Z.endDocument();
    }
  };
  function wC5(A, B, Q, Z, G) {
    function Y(W1) {
      if (W1 > 65535) {
        W1 -= 65536;
        var I1 = 55296 + (W1 >> 10);
        var P1 = 56320 + (W1 & 1023);
        return String.fromCharCode(I1, P1);
      } else {
        return String.fromCharCode(W1);
      }
    }
    function I(W1) {
      var I1 = W1.slice(1, -1);
      if (Object.hasOwnProperty.call(Q, I1)) {
        return Q[I1];
      } else if (I1.charAt(0) === "#") {
        return Y(parseInt(I1.substr(1).replace("x", "0x")));
      } else {
        G.error("entity not found:" + W1);
        return W1;
      }
    }
    function W(W1) {
      if (W1 > D) {
        var I1 = A.substring(D, W1).replace(/&#?\w+;/g, I);
        if (K) {
          J(D);
        }
        Z.characters(I1, 0, W1 - D);
        D = W1;
      }
    }
    function J(W1, I1) {
      while (W1 >= F && (I1 = V.exec(A))) {
        X = I1.index;
        F = X + I1[0].length;
        K.lineNumber++;
      }
      K.columnNumber = W1 - X + 1;
    }
    var X = 0;
    var F = 0;
    var V = /.*(?:\r\n?|\n)|.*$/g;
    var K = Z.locator;
    var H = [{
      currentNSMap: B
    }];
    var z = {};
    var D = 0;
    while (true) {
      try {
        var C = A.indexOf("<", D);
        if (C < 0) {
          if (!A.substr(D).match(/^\s*$/)) {
            var w = Z.doc;
            var L = w.createTextNode(A.substr(D));
            w.appendChild(L);
            Z.currentElement = L;
          }
          return;
        }
        if (C > D) {
          W(C);
        }
        switch (A.charAt(C + 1)) {
          case "/":
            var u = A.indexOf(">", C + 3);
            var N = A.substring(C + 2, u).replace(/[ \t\n\r]+$/g, "");
            var T = H.pop();
            if (u < 0) {
              N = A.substring(C + 2).replace(/[\s<].*/, "");
              G.error("end tag name: " + N + " is not complete:" + T.tagName);
              u = C + 1 + N.length;
            } else if (N.match(/\s</)) {
              N = N.replace(/[\s<].*/, "");
              G.error("end tag name: " + N + " maybe not complete");
              u = C + 1 + N.length;
            }
            var M = T.localNSMap;
            var P = T.tagName == N;
            var _ = P || T.tagName && T.tagName.toLowerCase() == N.toLowerCase();
            if (_) {
              Z.endElement(T.uri, T.localName, N);
              if (M) {
                for (var b in M) {
                  if (Object.prototype.hasOwnProperty.call(M, b)) {
                    Z.endPrefixMapping(b);
                  }
                }
              }
              if (!P) {
                G.fatalError("end tag name: " + N + " is not match the current start tagName:" + T.tagName);
              }
            } else {
              H.push(T);
            }
            u++;
            break;
          case "?":
            if (K) {
              J(C);
            }
            u = OC5(A, C, Z);
            break;
          case "!":
            if (K) {
              J(C);
            }
            u = MC5(A, C, Z, G);
            break;
          default:
            if (K) {
              J(C);
            }
            var j = new lkB();
            var l = H[H.length - 1].currentNSMap;
            var u = qC5(A, C, j, l, I, G);
            var o = j.length;
            if (!j.closed && LC5(A, u, j.tagName, z)) {
              j.closed = true;
              if (!Q.nbsp) {
                G.warning("unclosed xml attribute");
              }
            }
            if (K && o) {
              var m = ukB(K, {});
              for (var S = 0; S < o; S++) {
                var a = j[S];
                J(a.offset);
                a.locator = ukB(K, {});
              }
              Z.locator = m;
              if (mkB(j, Z, l)) {
                H.push(j);
              }
              Z.locator = K;
            } else if (mkB(j, Z, l)) {
              H.push(j);
            }
            if (VI1.isHTML(j.uri) && !j.closed) {
              u = NC5(A, u, j.tagName, I, Z);
            } else {
              u++;
            }
        }
      } catch (W1) {
        if (W1 instanceof N01) {
          throw W1;
        }
        G.error("element parse error: " + W1);
        u = -1;
      }
      if (u > D) {
        D = u;
      } else {
        W(Math.max(C, D) + 1);
      }
    }
  }
  function ukB(A, B) {
    B.lineNumber = A.lineNumber;
    B.columnNumber = A.columnNumber;
    return B;
  }
  function qC5(A, B, Q, Z, G, Y) {
    function I(H, z, D) {
      if (Q.attributeNames.hasOwnProperty(H)) {
        Y.fatalError("Attribute " + H + " redefined");
      }
      Q.addValue(H, z.replace(/[\t\n\r]/g, " ").replace(/&#?\w+;/g, G), D);
    }
    var W;
    var J;
    var X = ++B;
    var F = JI1;
    while (true) {
      var V = A.charAt(X);
      switch (V) {
        case "=":
          if (F === bv) {
            W = A.slice(B, X);
            F = XI1;
          } else if (F === $01) {
            F = XI1;
          } else {
            throw new Error("attribute equal must after attrName");
          }
          break;
        case "'":
        case "\"":
          if (F === XI1 || F === bv) {
            if (F === bv) {
              Y.warning("attribute value must after \"=\"");
              W = A.slice(B, X);
            }
            B = X + 1;
            X = A.indexOf(V, B);
            if (X > 0) {
              J = A.slice(B, X);
              I(W, J, B - 1);
              F = q01;
            } else {
              throw new Error("attribute value no end '" + V + "' match");
            }
          } else if (F == w01) {
            J = A.slice(B, X);
            I(W, J, B);
            Y.warning("attribute \"" + W + "\" missed start quot(" + V + ")!!");
            B = X + 1;
            F = q01;
          } else {
            throw new Error("attribute value must after \"=\"");
          }
          break;
        case "/":
          switch (F) {
            case JI1:
              Q.setTagName(A.slice(B, X));
            case q01:
            case FI1:
            case wf1:
              F = wf1;
              Q.closed = true;
            case w01:
            case bv:
              break;
            case $01:
              Q.closed = true;
              break;
            default:
              throw new Error("attribute invalid close char('/')");
          }
          break;
        case "":
          Y.error("unexpected end of input");
          if (F == JI1) {
            Q.setTagName(A.slice(B, X));
          }
          return X;
        case ">":
          switch (F) {
            case JI1:
              Q.setTagName(A.slice(B, X));
            case q01:
            case FI1:
            case wf1:
              break;
            case w01:
            case bv:
              J = A.slice(B, X);
              if (J.slice(-1) === "/") {
                Q.closed = true;
                J = J.slice(0, -1);
              }
            case $01:
              if (F === $01) {
                J = W;
              }
              if (F == w01) {
                Y.warning("attribute \"" + J + "\" missed quot(\")!");
                I(W, J, B);
              } else {
                if (!VI1.isHTML(Z[""]) || !J.match(/^(?:disabled|checked|selected)$/i)) {
                  Y.warning("attribute \"" + J + "\" missed value!! \"" + J + "\" instead!!");
                }
                I(J, J, B);
              }
              break;
            case XI1:
              throw new Error("attribute value missed!!");
          }
          return X;
        case "":
          V = " ";
        default:
          if (V <= " ") {
            switch (F) {
              case JI1:
                Q.setTagName(A.slice(B, X));
                F = FI1;
                break;
              case bv:
                W = A.slice(B, X);
                F = $01;
                break;
              case w01:
                var J = A.slice(B, X);
                Y.warning("attribute \"" + J + "\" missed quot(\")!!");
                I(W, J, B);
              case q01:
                F = FI1;
                break;
            }
          } else {
            switch (F) {
              case $01:
                var K = Q.tagName;
                if (!VI1.isHTML(Z[""]) || !W.match(/^(?:disabled|checked|selected)$/i)) {
                  Y.warning("attribute \"" + W + "\" missed value!! \"" + W + "\" instead2!!");
                }
                I(W, W, B);
                B = X;
                F = bv;
                break;
              case q01:
                Y.warning("attribute space is required\"" + W + "\"!!");
              case FI1:
                F = bv;
                B = X;
                break;
              case XI1:
                F = w01;
                B = X;
                break;
              case wf1:
                throw new Error("elements closed character '/' and '>' must be connected to");
            }
          }
      }
      X++;
    }
  }
  function mkB(A, B, Q) {
    var Z = A.tagName;
    var G = null;
    var V = A.length;
    while (V--) {
      var Y = A[V];
      var I = Y.qName;
      var W = Y.value;
      var K = I.indexOf(":");
      if (K > 0) {
        var J = Y.prefix = I.slice(0, K);
        var X = I.slice(K + 1);
        var F = J === "xmlns" && X;
      } else {
        X = I;
        J = null;
        F = I === "xmlns" && "";
      }
      Y.localName = X;
      if (F !== false) {
        if (G == null) {
          G = {};
          ckB(Q, Q = {});
        }
        Q[F] = G[F] = W;
        Y.uri = VI1.XMLNS;
        B.startPrefixMapping(F, W);
      }
    }
    var V = A.length;
    while (V--) {
      Y = A[V];
      var J = Y.prefix;
      if (J) {
        if (J === "xml") {
          Y.uri = VI1.XML;
        }
        if (J !== "xmlns") {
          Y.uri = Q[J || ""];
        }
      }
    }
    var K = Z.indexOf(":");
    if (K > 0) {
      J = A.prefix = Z.slice(0, K);
      X = A.localName = Z.slice(K + 1);
    } else {
      J = null;
      X = A.localName = Z;
    }
    var H = A.uri = Q[J || ""];
    B.startElement(H, X, Z, A);
    if (A.closed) {
      B.endElement(H, X, Z);
      if (G) {
        for (J in G) {
          if (Object.prototype.hasOwnProperty.call(G, J)) {
            B.endPrefixMapping(J);
          }
        }
      }
    } else {
      A.currentNSMap = Q;
      A.localNSMap = G;
      return true;
    }
  }
  function NC5(A, B, Q, Z, G) {
    if (/^(?:script|textarea)$/i.test(Q)) {
      var Y = A.indexOf("</" + Q + ">", B);
      var I = A.substring(B + 1, Y);
      if (/[&<]/.test(I)) {
        if (/^script$/i.test(Q)) {
          G.characters(I, 0, I.length);
          return Y;
        }
        I = I.replace(/&#?\w+;/g, Z);
        G.characters(I, 0, I.length);
        return Y;
      }
    }
    return B + 1;
  }
  function LC5(A, B, Q, Z) {
    var G = Z[Q];
    if (G == null) {
      G = A.lastIndexOf("</" + Q + ">");
      if (G < B) {
        G = A.lastIndexOf("</" + Q);
      }
      Z[Q] = G;
    }
    return G < B;
  }
  function ckB(A, B) {
    for (var Q in A) {
      if (Object.prototype.hasOwnProperty.call(A, Q)) {
        B[Q] = A[Q];
      }
    }
  }
  function MC5(A, B, Q, Z) {
    var G = A.charAt(B + 2);
    switch (G) {
      case "-":
        if (A.charAt(B + 3) === "-") {
          var Y = A.indexOf("-->", B + 4);
          if (Y > B) {
            Q.comment(A, B + 4, Y - B - 4);
            return Y + 3;
          } else {
            Z.error("Unclosed comment");
            return -1;
          }
        } else {
          return -1;
        }
      default:
        if (A.substr(B + 3, 6) == "CDATA[") {
          var Y = A.indexOf("]]>", B + 9);
          Q.startCDATA();
          Q.characters(A, B + 9, Y - B - 9);
          Q.endCDATA();
          return Y + 3;
        }
        var I = RC5(A, B);
        var W = I.length;
        if (W > 1 && /!doctype/i.test(I[0][0])) {
          var J = I[1][0];
          var X = false;
          var F = false;
          if (W > 3) {
            if (/^public$/i.test(I[2][0])) {
              X = I[3][0];
              F = W > 4 && I[4][0];
            } else if (/^system$/i.test(I[2][0])) {
              F = I[3][0];
            }
          }
          var V = I[W - 1];
          Q.startDTD(J, X, F);
          Q.endDTD();
          return V.index + V[0].length;
        }
    }
    return -1;
  }
  function OC5(A, B, Q) {
    var Z = A.indexOf("?>", B);
    if (Z) {
      var G = A.substring(B, Z).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
      if (G) {
        var Y = G[0].length;
        Q.processingInstruction(G[1], G[2]);
        return Z + 2;
      } else {
        return -1;
      }
    }
    return -1;
  }
  function lkB() {
    this.attributeNames = {};
  }
  lkB.prototype = {
    setTagName: function (A) {
      if (!gkB.test(A)) {
        throw new Error("invalid tagName:" + A);
      }
      this.tagName = A;
    },
    addValue: function (A, B, Q) {
      if (!gkB.test(A)) {
        throw new Error("invalid attribute:" + A);
      }
      this.attributeNames[A] = this.length;
      this[this.length++] = {
        qName: A,
        value: B,
        offset: Q
      };
    },
    length: 0,
    getLocalName: function (A) {
      return this[A].localName;
    },
    getLocator: function (A) {
      return this[A].locator;
    },
    getQName: function (A) {
      return this[A].qName;
    },
    getURI: function (A) {
      return this[A].uri;
    },
    getValue: function (A) {
      return this[A].value;
    }
  };
  function RC5(A, B) {
    var Q;
    var Z = [];
    var G = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
    G.lastIndex = B;
    G.exec(A);
    while (Q = G.exec(A)) {
      Z.push(Q);
      if (Q[1]) {
        return Z;
      }
    }
  }
  TC5.XMLReader = dkB;
  TC5.ParseError = N01;
}