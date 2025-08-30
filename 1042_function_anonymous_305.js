(Ys0, Sp1) => {
  /*!
  localForage -- Offline Storage, Improved
  Version 1.10.0
  https://localforage.github.io/localForage
  (c) 2013-2017 Mozilla, Apache License 2.0
  */
  (function (A) {
    if (typeof Ys0 === "object" && typeof Sp1 !== "undefined") {
      Sp1.exports = A();
    } else if (typeof define === "function" && define.amd) {
      define([], A);
    } else {
      var B;
      if (typeof window !== "undefined") {
        B = window;
      } else if (typeof global !== "undefined") {
        B = global;
      } else if (typeof self !== "undefined") {
        B = self;
      } else {
        B = this;
      }
      B.localforage = A();
    }
  })(function () {
    var A;
    var B;
    var Q;
    return function Z(G, Y, I) {
      function W(F, V) {
        if (!Y[F]) {
          if (!G[F]) {
            var K = X1;
            if (!V && K) {
              return K(F, true);
            }
            if (J) {
              return J(F, true);
            }
            var H = new Error("Cannot find module '" + F + "'");
            H.code = "MODULE_NOT_FOUND";
            throw H;
          }
          var z = Y[F] = {
            exports: {}
          };
          G[F][0].call(z.exports, function (D) {
            var C = G[F][1][D];
            return W(C ? C : D);
          }, z, z.exports, Z, G, Y, I);
        }
        return Y[F].exports;
      }
      var J = X1;
      for (var X = 0; X < I.length; X++) {
        W(I[X]);
      }
      return W;
    }({
      1: [function (Z, G, Y) {
        (function (I) {
          var W = I.MutationObserver || I.WebKitMutationObserver;
          var J;
          if (W) {
            var X = 0;
            var F = new W(D);
            var V = I.document.createTextNode("");
            F.observe(V, {
              characterData: true
            });
            J = function () {
              V.data = X = ++X % 2;
            };
          } else if (!I.setImmediate && typeof I.MessageChannel !== "undefined") {
            var K = new I.MessageChannel();
            K.port1.onmessage = D;
            J = function () {
              K.port2.postMessage(0);
            };
          } else if ("document" in I && "onreadystatechange" in I.document.createElement("script")) {
            J = function () {
              var w = I.document.createElement("script");
              w.onreadystatechange = function () {
                D();
                w.onreadystatechange = null;
                w.parentNode.removeChild(w);
                w = null;
              };
              I.document.documentElement.appendChild(w);
            };
          } else {
            J = function () {
              setTimeout(D, 0);
            };
          }
          var H;
          var z = [];
          function D() {
            H = true;
            var w;
            var L;
            var N = z.length;
            while (N) {
              L = z;
              z = [];
              w = -1;
              while (++w < N) {
                L[w]();
              }
              N = z.length;
            }
            H = false;
          }
          G.exports = C;
          function C(w) {
            if (z.push(w) === 1 && !H) {
              J();
            }
          }
        }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
      }, {}],
      2: [function (Z, G, Y) {
        var I = Z(1);
        function W() {}
        var J = {};
        var X = ["REJECTED"];
        var F = ["FULFILLED"];
        var V = ["PENDING"];
        G.exports = K;
        function K(P) {
          if (typeof P !== "function") {
            throw new TypeError("resolver must be a function");
          }
          this.state = V;
          this.queue = [];
          this.outcome = undefined;
          if (P !== W) {
            C(this, P);
          }
        }
        K.prototype.catch = function (P) {
          return this.then(null, P);
        };
        K.prototype.then = function (P, _) {
          if (typeof P !== "function" && this.state === F || typeof _ !== "function" && this.state === X) {
            return this;
          }
          var b = new this.constructor(W);
          if (this.state !== V) {
            var j = this.state === F ? P : _;
            z(b, j, this.outcome);
          } else {
            this.queue.push(new H(b, P, _));
          }
          return b;
        };
        function H(P, _, b) {
          this.promise = P;
          if (typeof _ === "function") {
            this.onFulfilled = _;
            this.callFulfilled = this.otherCallFulfilled;
          }
          if (typeof b === "function") {
            this.onRejected = b;
            this.callRejected = this.otherCallRejected;
          }
        }
        H.prototype.callFulfilled = function (P) {
          J.resolve(this.promise, P);
        };
        H.prototype.otherCallFulfilled = function (P) {
          z(this.promise, this.onFulfilled, P);
        };
        H.prototype.callRejected = function (P) {
          J.reject(this.promise, P);
        };
        H.prototype.otherCallRejected = function (P) {
          z(this.promise, this.onRejected, P);
        };
        function z(P, _, b) {
          I(function () {
            var j;
            try {
              j = _(b);
            } catch (l) {
              return J.reject(P, l);
            }
            if (j === P) {
              J.reject(P, new TypeError("Cannot resolve promise with itself"));
            } else {
              J.resolve(P, j);
            }
          });
        }
        J.resolve = function (P, _) {
          var b = w(D, _);
          if (b.status === "error") {
            return J.reject(P, b.value);
          }
          var j = b.value;
          if (j) {
            C(P, j);
          } else {
            P.state = F;
            P.outcome = _;
            var l = -1;
            var u = P.queue.length;
            while (++l < u) {
              P.queue[l].callFulfilled(_);
            }
          }
          return P;
        };
        J.reject = function (P, _) {
          P.state = X;
          P.outcome = _;
          var b = -1;
          var j = P.queue.length;
          while (++b < j) {
            P.queue[b].callRejected(_);
          }
          return P;
        };
        function D(P) {
          var _ = P && P.then;
          if (P && (typeof P === "object" || typeof P === "function") && typeof _ === "function") {
            return function b() {
              _.apply(P, arguments);
            };
          }
        }
        function C(P, _) {
          var b = false;
          function j(m) {
            if (b) {
              return;
            }
            b = true;
            J.reject(P, m);
          }
          function l(m) {
            if (b) {
              return;
            }
            b = true;
            J.resolve(P, m);
          }
          function u() {
            _(l, j);
          }
          var o = w(u);
          if (o.status === "error") {
            j(o.value);
          }
        }
        function w(P, _) {
          var b = {};
          try {
            b.value = P(_);
            b.status = "success";
          } catch (j) {
            b.status = "error";
            b.value = j;
          }
          return b;
        }
        K.resolve = L;
        function L(P) {
          if (P instanceof this) {
            return P;
          }
          return J.resolve(new this(W), P);
        }
        K.reject = N;
        function N(P) {
          var _ = new this(W);
          return J.reject(_, P);
        }
        K.all = T;
        function T(P) {
          var _ = this;
          if (Object.prototype.toString.call(P) !== "[object Array]") {
            return this.reject(new TypeError("must be an array"));
          }
          var b = P.length;
          var j = false;
          if (!b) {
            return this.resolve([]);
          }
          var l = new Array(b);
          var u = 0;
          var o = -1;
          var m = new this(W);
          while (++o < b) {
            S(P[o], o);
          }
          return m;
          function S(a, W1) {
            _.resolve(a).then(I1, function (P1) {
              if (!j) {
                j = true;
                J.reject(m, P1);
              }
            });
            function I1(P1) {
              l[W1] = P1;
              if (++u === b && !j) {
                j = true;
                J.resolve(m, l);
              }
            }
          }
        }
        K.race = M;
        function M(P) {
          var _ = this;
          if (Object.prototype.toString.call(P) !== "[object Array]") {
            return this.reject(new TypeError("must be an array"));
          }
          var b = P.length;
          var j = false;
          if (!b) {
            return this.resolve([]);
          }
          var l = -1;
          var u = new this(W);
          while (++l < b) {
            o(P[l]);
          }
          return u;
          function o(m) {
            _.resolve(m).then(function (S) {
              if (!j) {
                j = true;
                J.resolve(u, S);
              }
            }, function (S) {
              if (!j) {
                j = true;
                J.reject(u, S);
              }
            });
          }
        }
      }, {
        "1": 1
      }],
      3: [function (Z, G, Y) {
        (function (I) {
          if (typeof I.Promise !== "function") {
            I.Promise = Z(2);
          }
        }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
      }, {
        "2": 2
      }],
      4: [function (Z, G, Y) {
        var I = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (U1) {
          return typeof U1;
        } : function (U1) {
          if (U1 && typeof Symbol === "function" && U1.constructor === Symbol && U1 !== Symbol.prototype) {
            return "symbol";
          } else {
            return typeof U1;
          }
        };
        function W(U1, A0) {
          if (!(U1 instanceof A0)) {
            throw new TypeError("Cannot call a class as a function");
          }
        }
        function J() {
          try {
            if (typeof indexedDB !== "undefined") {
              return indexedDB;
            }
            if (typeof webkitIndexedDB !== "undefined") {
              return webkitIndexedDB;
            }
            if (typeof mozIndexedDB !== "undefined") {
              return mozIndexedDB;
            }
            if (typeof OIndexedDB !== "undefined") {
              return OIndexedDB;
            }
            if (typeof msIndexedDB !== "undefined") {
              return msIndexedDB;
            }
          } catch (U1) {
            return;
          }
        }
        var X = J();
        function F() {
          try {
            if (!X || !X.open) {
              return false;
            }
            var U1 = typeof openDatabase !== "undefined" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform);
            var A0 = typeof fetch === "function" && fetch.toString().indexOf("[native code") !== -1;
            return (!U1 || A0) && typeof indexedDB !== "undefined" && typeof IDBKeyRange !== "undefined";
          } catch (u1) {
            return false;
          }
        }
        function V(U1, A0) {
          U1 = U1 || [];
          A0 = A0 || {};
          try {
            return new Blob(U1, A0);
          } catch (N0) {
            if (N0.name !== "TypeError") {
              throw N0;
            }
            var u1 = typeof BlobBuilder !== "undefined" ? BlobBuilder : typeof MSBlobBuilder !== "undefined" ? MSBlobBuilder : typeof MozBlobBuilder !== "undefined" ? MozBlobBuilder : WebKitBlobBuilder;
            var D0 = new u1();
            for (var O0 = 0; O0 < U1.length; O0 += 1) {
              D0.append(U1[O0]);
            }
            return D0.getBlob(A0.type);
          }
        }
        if (typeof Promise === "undefined") {
          Z(3);
        }
        var K = Promise;
        function H(U1, A0) {
          if (A0) {
            U1.then(function (u1) {
              A0(null, u1);
            }, function (u1) {
              A0(u1);
            });
          }
        }
        function z(U1, A0, u1) {
          if (typeof A0 === "function") {
            U1.then(A0);
          }
          if (typeof u1 === "function") {
            U1.catch(u1);
          }
        }
        function D(U1) {
          if (typeof U1 !== "string") {
            console.warn(U1 + " used as a key, but it is not a string.");
            U1 = String(U1);
          }
          return U1;
        }
        function C() {
          if (arguments.length && typeof arguments[arguments.length - 1] === "function") {
            return arguments[arguments.length - 1];
          }
        }
        var w = "local-forage-detect-blob-support";
        var L = undefined;
        var N = {};
        var T = Object.prototype.toString;
        var M = "readonly";
        var P = "readwrite";
        function _(U1) {
          var A0 = U1.length;
          var u1 = new ArrayBuffer(A0);
          var D0 = new Uint8Array(u1);
          for (var O0 = 0; O0 < A0; O0++) {
            D0[O0] = U1.charCodeAt(O0);
          }
          return u1;
        }
        function b(U1) {
          return new K(function (A0) {
            var u1 = U1.transaction(w, P);
            var D0 = V([""]);
            u1.objectStore(w).put(D0, "key");
            u1.onabort = function (O0) {
              O0.preventDefault();
              O0.stopPropagation();
              A0(false);
            };
            u1.oncomplete = function () {
              var O0 = navigator.userAgent.match(/Chrome\/(\d+)/);
              var N0 = navigator.userAgent.match(/Edge\//);
              A0(N0 || !O0 || parseInt(O0[1], 10) >= 43);
            };
          }).catch(function () {
            return false;
          });
        }
        function j(U1) {
          if (typeof L === "boolean") {
            return K.resolve(L);
          }
          return b(U1).then(function (A0) {
            L = A0;
            return L;
          });
        }
        function l(U1) {
          var A0 = N[U1.name];
          var u1 = {};
          u1.promise = new K(function (D0, O0) {
            u1.resolve = D0;
            u1.reject = O0;
          });
          A0.deferredOperations.push(u1);
          if (!A0.dbReady) {
            A0.dbReady = u1.promise;
          } else {
            A0.dbReady = A0.dbReady.then(function () {
              return u1.promise;
            });
          }
        }
        function u(U1) {
          var A0 = N[U1.name];
          var u1 = A0.deferredOperations.pop();
          if (u1) {
            u1.resolve();
            return u1.promise;
          }
        }
        function o(U1, A0) {
          var u1 = N[U1.name];
          var D0 = u1.deferredOperations.pop();
          if (D0) {
            D0.reject(A0);
            return D0.promise;
          }
        }
        function m(U1, A0) {
          return new K(function (u1, D0) {
            N[U1.name] = N[U1.name] || H1();
            if (U1.db) {
              if (A0) {
                l(U1);
                U1.db.close();
              } else {
                return u1(U1.db);
              }
            }
            var O0 = [U1.name];
            if (A0) {
              O0.push(U1.version);
            }
            var N0 = X.open.apply(X, O0);
            if (A0) {
              N0.onupgradeneeded = function (QA) {
                var UA = N0.result;
                try {
                  UA.createObjectStore(U1.storeName);
                  if (QA.oldVersion <= 1) {
                    UA.createObjectStore(w);
                  }
                } catch (JA) {
                  if (JA.name === "ConstraintError") {
                    console.warn("The database \"" + U1.name + "\" has been upgraded from version " + QA.oldVersion + " to version " + QA.newVersion + ", but the storage \"" + U1.storeName + "\" already exists.");
                  } else {
                    throw JA;
                  }
                }
              };
            }
            N0.onerror = function (QA) {
              QA.preventDefault();
              D0(N0.error);
            };
            N0.onsuccess = function () {
              var QA = N0.result;
              QA.onversionchange = function (UA) {
                UA.target.close();
              };
              u1(QA);
              u(U1);
            };
          });
        }
        function S(U1) {
          return m(U1, false);
        }
        function a(U1) {
          return m(U1, true);
        }
        function W1(U1, A0) {
          if (!U1.db) {
            return true;
          }
          var u1 = !U1.db.objectStoreNames.contains(U1.storeName);
          var D0 = U1.version < U1.db.version;
          var O0 = U1.version > U1.db.version;
          if (D0) {
            if (U1.version !== A0) {
              console.warn(`${"The database \"" + U1.name}" can't be downgraded from version ${U1.db.version} to version ${U1.version}.`);
            }
            U1.version = U1.db.version;
          }
          if (O0 || u1) {
            if (u1) {
              var N0 = U1.db.version + 1;
              if (N0 > U1.version) {
                U1.version = N0;
              }
            }
            return true;
          }
          return false;
        }
        function I1(U1) {
          return new K(function (A0, u1) {
            var D0 = new FileReader();
            D0.onerror = u1;
            D0.onloadend = function (O0) {
              var N0 = btoa(O0.target.result || "");
              A0({
                __local_forage_encoded_blob: true,
                data: N0,
                type: U1.type
              });
            };
            D0.readAsBinaryString(U1);
          });
        }
        function P1(U1) {
          var A0 = _(atob(U1.data));
          return V([A0], {
            type: U1.type
          });
        }
        function n1(U1) {
          return U1 && U1.__local_forage_encoded_blob;
        }
        function Y0(U1) {
          var A0 = this;
          var u1 = A0._initReady().then(function () {
            var D0 = N[A0._dbInfo.name];
            if (D0 && D0.dbReady) {
              return D0.dbReady;
            }
          });
          z(u1, U1, U1);
          return u1;
        }
        function R0(U1) {
          l(U1);
          var A0 = N[U1.name];
          var u1 = A0.forages;
          for (var D0 = 0; D0 < u1.length; D0++) {
            var O0 = u1[D0];
            if (O0._dbInfo.db) {
              O0._dbInfo.db.close();
              O0._dbInfo.db = null;
            }
          }
          U1.db = null;
          return S(U1).then(function (N0) {
            U1.db = N0;
            if (W1(U1)) {
              return a(U1);
            }
            return N0;
          }).then(function (N0) {
            U1.db = A0.db = N0;
            for (var QA = 0; QA < u1.length; QA++) {
              u1[QA]._dbInfo.db = N0;
            }
          }).catch(function (N0) {
            o(U1, N0);
            throw N0;
          });
        }
        function q0(U1, A0, u1, D0 = 1) {
          try {
            var O0 = U1.db.transaction(U1.storeName, A0);
            u1(null, O0);
          } catch (N0) {
            if (D0 > 0 && (!U1.db || N0.name === "InvalidStateError" || N0.name === "NotFoundError")) {
              return K.resolve().then(function () {
                if (!U1.db || N0.name === "NotFoundError" && !U1.db.objectStoreNames.contains(U1.storeName) && U1.version <= U1.db.version) {
                  if (U1.db) {
                    U1.version = U1.db.version + 1;
                  }
                  return a(U1);
                }
              }).then(function () {
                return R0(U1).then(function () {
                  q0(U1, A0, u1, D0 - 1);
                });
              }).catch(u1);
            }
            u1(N0);
          }
        }
        function H1() {
          return {
            forages: [],
            db: null,
            dbReady: null,
            deferredOperations: []
          };
        }
        function m1(U1) {
          var A0 = this;
          var u1 = {
            db: null
          };
          if (U1) {
            for (var D0 in U1) {
              u1[D0] = U1[D0];
            }
          }
          var O0 = N[u1.name];
          if (!O0) {
            O0 = H1();
            N[u1.name] = O0;
          }
          O0.forages.push(A0);
          if (!A0._initReady) {
            A0._initReady = A0.ready;
            A0.ready = Y0;
          }
          var N0 = [];
          function QA() {
            return K.resolve();
          }
          for (var UA = 0; UA < O0.forages.length; UA++) {
            var JA = O0.forages[UA];
            if (JA !== A0) {
              N0.push(JA._initReady().catch(QA));
            }
          }
          var OA = O0.forages.slice(0);
          return K.all(N0).then(function () {
            u1.db = O0.db;
            return S(u1);
          }).then(function (cA) {
            u1.db = cA;
            if (W1(u1, A0._defaultConfig.version)) {
              return a(u1);
            }
            return cA;
          }).then(function (cA) {
            u1.db = O0.db = cA;
            A0._dbInfo = u1;
            for (var G2 = 0; G2 < OA.length; G2++) {
              var FQ = OA[G2];
              if (FQ !== A0) {
                FQ._dbInfo.db = u1.db;
                FQ._dbInfo.version = u1.version;
              }
            }
          });
        }
        function k1(U1, A0) {
          var u1 = this;
          U1 = D(U1);
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              q0(u1._dbInfo, M, function (QA, UA) {
                if (QA) {
                  return N0(QA);
                }
                try {
                  var JA = UA.objectStore(u1._dbInfo.storeName);
                  var OA = JA.get(U1);
                  OA.onsuccess = function () {
                    var cA = OA.result;
                    if (cA === undefined) {
                      cA = null;
                    }
                    if (n1(cA)) {
                      cA = P1(cA);
                    }
                    O0(cA);
                  };
                  OA.onerror = function () {
                    N0(OA.error);
                  };
                } catch (cA) {
                  N0(cA);
                }
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function I0(U1, A0) {
          var u1 = this;
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              q0(u1._dbInfo, M, function (QA, UA) {
                if (QA) {
                  return N0(QA);
                }
                try {
                  var JA = UA.objectStore(u1._dbInfo.storeName);
                  var OA = JA.openCursor();
                  var cA = 1;
                  OA.onsuccess = function () {
                    var G2 = OA.result;
                    if (G2) {
                      var FQ = G2.value;
                      if (n1(FQ)) {
                        FQ = P1(FQ);
                      }
                      var gQ = U1(FQ, G2.key, cA++);
                      if (gQ !== undefined) {
                        O0(gQ);
                      } else {
                        G2.continue();
                      }
                    } else {
                      O0();
                    }
                  };
                  OA.onerror = function () {
                    N0(OA.error);
                  };
                } catch (G2) {
                  N0(G2);
                }
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function F0(U1, A0, u1) {
          var D0 = this;
          U1 = D(U1);
          var O0 = new K(function (N0, QA) {
            var UA;
            D0.ready().then(function () {
              UA = D0._dbInfo;
              if (T.call(A0) === "[object Blob]") {
                return j(UA.db).then(function (JA) {
                  if (JA) {
                    return A0;
                  }
                  return I1(A0);
                });
              }
              return A0;
            }).then(function (JA) {
              q0(D0._dbInfo, P, function (OA, cA) {
                if (OA) {
                  return QA(OA);
                }
                try {
                  var G2 = cA.objectStore(D0._dbInfo.storeName);
                  if (JA === null) {
                    JA = undefined;
                  }
                  var FQ = G2.put(JA, U1);
                  cA.oncomplete = function () {
                    if (JA === undefined) {
                      JA = null;
                    }
                    N0(JA);
                  };
                  cA.onabort = cA.onerror = function () {
                    var gQ = FQ.error ? FQ.error : FQ.transaction.error;
                    QA(gQ);
                  };
                } catch (gQ) {
                  QA(gQ);
                }
              });
            }).catch(QA);
          });
          H(O0, u1);
          return O0;
        }
        function H0(U1, A0) {
          var u1 = this;
          U1 = D(U1);
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              q0(u1._dbInfo, P, function (QA, UA) {
                if (QA) {
                  return N0(QA);
                }
                try {
                  var JA = UA.objectStore(u1._dbInfo.storeName);
                  var OA = JA.delete(U1);
                  UA.oncomplete = function () {
                    O0();
                  };
                  UA.onerror = function () {
                    N0(OA.error);
                  };
                  UA.onabort = function () {
                    var cA = OA.error ? OA.error : OA.transaction.error;
                    N0(cA);
                  };
                } catch (cA) {
                  N0(cA);
                }
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function A1(U1) {
          var A0 = this;
          var u1 = new K(function (D0, O0) {
            A0.ready().then(function () {
              q0(A0._dbInfo, P, function (N0, QA) {
                if (N0) {
                  return O0(N0);
                }
                try {
                  var UA = QA.objectStore(A0._dbInfo.storeName);
                  var JA = UA.clear();
                  QA.oncomplete = function () {
                    D0();
                  };
                  QA.onabort = QA.onerror = function () {
                    var OA = JA.error ? JA.error : JA.transaction.error;
                    O0(OA);
                  };
                } catch (OA) {
                  O0(OA);
                }
              });
            }).catch(O0);
          });
          H(u1, U1);
          return u1;
        }
        function G1(U1) {
          var A0 = this;
          var u1 = new K(function (D0, O0) {
            A0.ready().then(function () {
              q0(A0._dbInfo, M, function (N0, QA) {
                if (N0) {
                  return O0(N0);
                }
                try {
                  var UA = QA.objectStore(A0._dbInfo.storeName);
                  var JA = UA.count();
                  JA.onsuccess = function () {
                    D0(JA.result);
                  };
                  JA.onerror = function () {
                    O0(JA.error);
                  };
                } catch (OA) {
                  O0(OA);
                }
              });
            }).catch(O0);
          });
          H(u1, U1);
          return u1;
        }
        function F1(U1, A0) {
          var u1 = this;
          var D0 = new K(function (O0, N0) {
            if (U1 < 0) {
              O0(null);
              return;
            }
            u1.ready().then(function () {
              q0(u1._dbInfo, M, function (QA, UA) {
                if (QA) {
                  return N0(QA);
                }
                try {
                  var JA = UA.objectStore(u1._dbInfo.storeName);
                  var OA = false;
                  var cA = JA.openKeyCursor();
                  cA.onsuccess = function () {
                    var G2 = cA.result;
                    if (!G2) {
                      O0(null);
                      return;
                    }
                    if (U1 === 0) {
                      O0(G2.key);
                    } else if (!OA) {
                      OA = true;
                      G2.advance(U1);
                    } else {
                      O0(G2.key);
                    }
                  };
                  cA.onerror = function () {
                    N0(cA.error);
                  };
                } catch (G2) {
                  N0(G2);
                }
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function h1(U1) {
          var A0 = this;
          var u1 = new K(function (D0, O0) {
            A0.ready().then(function () {
              q0(A0._dbInfo, M, function (N0, QA) {
                if (N0) {
                  return O0(N0);
                }
                try {
                  var UA = QA.objectStore(A0._dbInfo.storeName);
                  var JA = UA.openKeyCursor();
                  var OA = [];
                  JA.onsuccess = function () {
                    var cA = JA.result;
                    if (!cA) {
                      D0(OA);
                      return;
                    }
                    OA.push(cA.key);
                    cA.continue();
                  };
                  JA.onerror = function () {
                    O0(JA.error);
                  };
                } catch (cA) {
                  O0(cA);
                }
              });
            }).catch(O0);
          });
          H(u1, U1);
          return u1;
        }
        function N1(U1, A0) {
          A0 = C.apply(this, arguments);
          var u1 = this.config();
          U1 = typeof U1 !== "function" && U1 || {};
          if (!U1.name) {
            U1.name = U1.name || u1.name;
            U1.storeName = U1.storeName || u1.storeName;
          }
          var D0 = this;
          var O0;
          if (!U1.name) {
            O0 = K.reject("Invalid arguments");
          } else {
            var N0 = U1.name === u1.name && D0._dbInfo.db;
            var QA = N0 ? K.resolve(D0._dbInfo.db) : S(U1).then(function (UA) {
              var JA = N[U1.name];
              var OA = JA.forages;
              JA.db = UA;
              for (var cA = 0; cA < OA.length; cA++) {
                OA[cA]._dbInfo.db = UA;
              }
              return UA;
            });
            if (!U1.storeName) {
              O0 = QA.then(function (UA) {
                l(U1);
                var JA = N[U1.name];
                var OA = JA.forages;
                UA.close();
                for (var cA = 0; cA < OA.length; cA++) {
                  var G2 = OA[cA];
                  G2._dbInfo.db = null;
                }
                var FQ = new K(function (gQ, P9) {
                  var H9 = X.deleteDatabase(U1.name);
                  H9.onerror = function () {
                    var N9 = H9.result;
                    if (N9) {
                      N9.close();
                    }
                    P9(H9.error);
                  };
                  H9.onblocked = function () {
                    console.warn("dropInstance blocked for database \"" + U1.name + "\" until all open connections are closed");
                  };
                  H9.onsuccess = function () {
                    var N9 = H9.result;
                    if (N9) {
                      N9.close();
                    }
                    gQ(N9);
                  };
                });
                return FQ.then(function (gQ) {
                  JA.db = gQ;
                  for (var P9 = 0; P9 < OA.length; P9++) {
                    var H9 = OA[P9];
                    u(H9._dbInfo);
                  }
                }).catch(function (gQ) {
                  (o(U1, gQ) || K.resolve()).catch(function () {});
                  throw gQ;
                });
              });
            } else {
              O0 = QA.then(function (UA) {
                if (!UA.objectStoreNames.contains(U1.storeName)) {
                  return;
                }
                var JA = UA.version + 1;
                l(U1);
                var OA = N[U1.name];
                var cA = OA.forages;
                UA.close();
                for (var G2 = 0; G2 < cA.length; G2++) {
                  var FQ = cA[G2];
                  FQ._dbInfo.db = null;
                  FQ._dbInfo.version = JA;
                }
                var gQ = new K(function (P9, H9) {
                  var N9 = X.open(U1.name, JA);
                  N9.onerror = function (T8) {
                    var C3 = N9.result;
                    C3.close();
                    H9(T8);
                  };
                  N9.onupgradeneeded = function () {
                    var T8 = N9.result;
                    T8.deleteObjectStore(U1.storeName);
                  };
                  N9.onsuccess = function () {
                    var T8 = N9.result;
                    T8.close();
                    P9(T8);
                  };
                });
                return gQ.then(function (P9) {
                  OA.db = P9;
                  for (var H9 = 0; H9 < cA.length; H9++) {
                    var N9 = cA[H9];
                    N9._dbInfo.db = P9;
                    u(N9._dbInfo);
                  }
                }).catch(function (P9) {
                  (o(U1, P9) || K.resolve()).catch(function () {});
                  throw P9;
                });
              });
            }
          }
          H(O0, A0);
          return O0;
        }
        var y1 = {
          _driver: "asyncStorage",
          _initStorage: m1,
          _support: F(),
          iterate: I0,
          getItem: k1,
          setItem: F0,
          removeItem: H0,
          clear: A1,
          length: G1,
          key: F1,
          keys: h1,
          dropInstance: N1
        };
        function s1() {
          return typeof openDatabase === "function";
        }
        var l1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        var B0 = "~~local_forage_type~";
        var $0 = /^~~local_forage_type~([^~]+)~/;
        var C1 = "__lfsc__:";
        var r1 = C1.length;
        var f0 = "arbf";
        var T0 = "blob";
        var r0 = "si08";
        var MA = "ui08";
        var FA = "uic8";
        var vA = "si16";
        var fA = "si32";
        var QB = "ur16";
        var Q5 = "ui32";
        var mA = "fl32";
        var Z2 = "fl64";
        var B2 = r1 + f0.length;
        var F2 = Object.prototype.toString;
        function bA(U1) {
          var A0 = U1.length * 0.75;
          var u1 = U1.length;
          var D0;
          var O0 = 0;
          var N0;
          var QA;
          var UA;
          var JA;
          if (U1[U1.length - 1] === "=") {
            A0--;
            if (U1[U1.length - 2] === "=") {
              A0--;
            }
          }
          var OA = new ArrayBuffer(A0);
          var cA = new Uint8Array(OA);
          for (D0 = 0; D0 < u1; D0 += 4) {
            N0 = l1.indexOf(U1[D0]);
            QA = l1.indexOf(U1[D0 + 1]);
            UA = l1.indexOf(U1[D0 + 2]);
            JA = l1.indexOf(U1[D0 + 3]);
            cA[O0++] = N0 << 2 | QA >> 4;
            cA[O0++] = (QA & 15) << 4 | UA >> 2;
            cA[O0++] = (UA & 3) << 6 | JA & 63;
          }
          return OA;
        }
        function T2(U1) {
          var A0 = new Uint8Array(U1);
          var u1 = "";
          var D0;
          for (D0 = 0; D0 < A0.length; D0 += 3) {
            u1 += l1[A0[D0] >> 2];
            u1 += l1[(A0[D0] & 3) << 4 | A0[D0 + 1] >> 4];
            u1 += l1[(A0[D0 + 1] & 15) << 2 | A0[D0 + 2] >> 6];
            u1 += l1[A0[D0 + 2] & 63];
          }
          if (A0.length % 3 === 2) {
            u1 = u1.substring(0, u1.length - 1) + "=";
          } else if (A0.length % 3 === 1) {
            u1 = u1.substring(0, u1.length - 2) + "==";
          }
          return u1;
        }
        function dB(U1, A0) {
          var u1 = "";
          if (U1) {
            u1 = F2.call(U1);
          }
          if (U1 && (u1 === "[object ArrayBuffer]" || U1.buffer && F2.call(U1.buffer) === "[object ArrayBuffer]")) {
            var D0;
            var O0 = C1;
            if (U1 instanceof ArrayBuffer) {
              D0 = U1;
              O0 += f0;
            } else {
              D0 = U1.buffer;
              if (u1 === "[object Int8Array]") {
                O0 += r0;
              } else if (u1 === "[object Uint8Array]") {
                O0 += MA;
              } else if (u1 === "[object Uint8ClampedArray]") {
                O0 += FA;
              } else if (u1 === "[object Int16Array]") {
                O0 += vA;
              } else if (u1 === "[object Uint16Array]") {
                O0 += QB;
              } else if (u1 === "[object Int32Array]") {
                O0 += fA;
              } else if (u1 === "[object Uint32Array]") {
                O0 += Q5;
              } else if (u1 === "[object Float32Array]") {
                O0 += mA;
              } else if (u1 === "[object Float64Array]") {
                O0 += Z2;
              } else {
                A0(new Error("Failed to get type for BinaryArray"));
              }
            }
            A0(O0 + T2(D0));
          } else if (u1 === "[object Blob]") {
            var N0 = new FileReader();
            N0.onload = function () {
              var QA = B0 + U1.type + "~" + T2(this.result);
              A0(C1 + T0 + QA);
            };
            N0.readAsArrayBuffer(U1);
          } else {
            try {
              A0(JSON.stringify(U1));
            } catch (QA) {
              console.error("Couldn't convert value into a JSON string: ", U1);
              A0(null, QA);
            }
          }
        }
        function x4(U1) {
          if (U1.substring(0, r1) !== C1) {
            return JSON.parse(U1);
          }
          var A0 = U1.substring(B2);
          var u1 = U1.substring(r1, B2);
          var D0;
          if (u1 === T0 && $0.test(A0)) {
            var O0 = A0.match($0);
            D0 = O0[1];
            A0 = A0.substring(O0[0].length);
          }
          var N0 = bA(A0);
          switch (u1) {
            case f0:
              return N0;
            case T0:
              return V([N0], {
                type: D0
              });
            case r0:
              return new Int8Array(N0);
            case MA:
              return new Uint8Array(N0);
            case FA:
              return new Uint8ClampedArray(N0);
            case vA:
              return new Int16Array(N0);
            case QB:
              return new Uint16Array(N0);
            case fA:
              return new Int32Array(N0);
            case Q5:
              return new Uint32Array(N0);
            case mA:
              return new Float32Array(N0);
            case Z2:
              return new Float64Array(N0);
            default:
              throw new Error("Unkown type: " + u1);
          }
        }
        var $6 = {
          serialize: dB,
          deserialize: x4,
          stringToBuffer: bA,
          bufferToString: T2
        };
        function r8(U1, A0, u1, D0) {
          U1.executeSql("CREATE TABLE IF NOT EXISTS " + A0.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], u1, D0);
        }
        function EB(U1) {
          var A0 = this;
          var u1 = {
            db: null
          };
          if (U1) {
            for (var D0 in U1) {
              u1[D0] = typeof U1[D0] !== "string" ? U1[D0].toString() : U1[D0];
            }
          }
          var O0 = new K(function (N0, QA) {
            try {
              u1.db = openDatabase(u1.name, String(u1.version), u1.description, u1.size);
            } catch (UA) {
              return QA(UA);
            }
            u1.db.transaction(function (UA) {
              r8(UA, u1, function () {
                A0._dbInfo = u1;
                N0();
              }, function (JA, OA) {
                QA(OA);
              });
            }, QA);
          });
          u1.serializer = $6;
          return O0;
        }
        function w6(U1, A0, u1, D0, O0, N0) {
          U1.executeSql(u1, D0, O0, function (QA, UA) {
            if (UA.code === UA.SYNTAX_ERR) {
              QA.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [A0.storeName], function (JA, OA) {
                if (!OA.rows.length) {
                  r8(JA, A0, function () {
                    JA.executeSql(u1, D0, O0, N0);
                  }, N0);
                } else {
                  N0(JA, UA);
                }
              }, N0);
            } else {
              N0(QA, UA);
            }
          }, N0);
        }
        function H3(U1, A0) {
          var u1 = this;
          U1 = D(U1);
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              var QA = u1._dbInfo;
              QA.db.transaction(function (UA) {
                w6(UA, QA, "SELECT * FROM " + QA.storeName + " WHERE key = ? LIMIT 1", [U1], function (JA, OA) {
                  var cA = OA.rows.length ? OA.rows.item(0).value : null;
                  if (cA) {
                    cA = QA.serializer.deserialize(cA);
                  }
                  O0(cA);
                }, function (JA, OA) {
                  N0(OA);
                });
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function p6(U1, A0) {
          var u1 = this;
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              var QA = u1._dbInfo;
              QA.db.transaction(function (UA) {
                w6(UA, QA, "SELECT * FROM " + QA.storeName, [], function (JA, OA) {
                  var cA = OA.rows;
                  var G2 = cA.length;
                  for (var FQ = 0; FQ < G2; FQ++) {
                    var gQ = cA.item(FQ);
                    var P9 = gQ.value;
                    if (P9) {
                      P9 = QA.serializer.deserialize(P9);
                    }
                    P9 = U1(P9, gQ.key, FQ + 1);
                    if (P9 !== undefined) {
                      O0(P9);
                      return;
                    }
                  }
                  O0();
                }, function (JA, OA) {
                  N0(OA);
                });
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function q6(U1, A0, u1, D0) {
          var O0 = this;
          U1 = D(U1);
          var N0 = new K(function (QA, UA) {
            O0.ready().then(function () {
              if (A0 === undefined) {
                A0 = null;
              }
              var JA = A0;
              var OA = O0._dbInfo;
              OA.serializer.serialize(A0, function (cA, G2) {
                if (G2) {
                  UA(G2);
                } else {
                  OA.db.transaction(function (FQ) {
                    w6(FQ, OA, "INSERT OR REPLACE INTO " + OA.storeName + " (key, value) VALUES (?, ?)", [U1, cA], function () {
                      QA(JA);
                    }, function (gQ, P9) {
                      UA(P9);
                    });
                  }, function (FQ) {
                    if (FQ.code === FQ.QUOTA_ERR) {
                      if (D0 > 0) {
                        QA(q6.apply(O0, [U1, JA, u1, D0 - 1]));
                        return;
                      }
                      UA(FQ);
                    }
                  });
                }
              });
            }).catch(UA);
          });
          H(N0, u1);
          return N0;
        }
        function F8(U1, A0, u1) {
          return q6.apply(this, [U1, A0, u1, 1]);
        }
        function z3(U1, A0) {
          var u1 = this;
          U1 = D(U1);
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              var QA = u1._dbInfo;
              QA.db.transaction(function (UA) {
                w6(UA, QA, "DELETE FROM " + QA.storeName + " WHERE key = ?", [U1], function () {
                  O0();
                }, function (JA, OA) {
                  N0(OA);
                });
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function c7(U1) {
          var A0 = this;
          var u1 = new K(function (D0, O0) {
            A0.ready().then(function () {
              var N0 = A0._dbInfo;
              N0.db.transaction(function (QA) {
                w6(QA, N0, "DELETE FROM " + N0.storeName, [], function () {
                  D0();
                }, function (UA, JA) {
                  O0(JA);
                });
              });
            }).catch(O0);
          });
          H(u1, U1);
          return u1;
        }
        function D3(U1) {
          var A0 = this;
          var u1 = new K(function (D0, O0) {
            A0.ready().then(function () {
              var N0 = A0._dbInfo;
              N0.db.transaction(function (QA) {
                w6(QA, N0, "SELECT COUNT(key) as c FROM " + N0.storeName, [], function (UA, JA) {
                  var OA = JA.rows.item(0).c;
                  D0(OA);
                }, function (UA, JA) {
                  O0(JA);
                });
              });
            }).catch(O0);
          });
          H(u1, U1);
          return u1;
        }
        function g9(U1, A0) {
          var u1 = this;
          var D0 = new K(function (O0, N0) {
            u1.ready().then(function () {
              var QA = u1._dbInfo;
              QA.db.transaction(function (UA) {
                w6(UA, QA, "SELECT key FROM " + QA.storeName + " WHERE id = ? LIMIT 1", [U1 + 1], function (JA, OA) {
                  var cA = OA.rows.length ? OA.rows.item(0).key : null;
                  O0(cA);
                }, function (JA, OA) {
                  N0(OA);
                });
              });
            }).catch(N0);
          });
          H(D0, A0);
          return D0;
        }
        function N6(U1) {
          var A0 = this;
          var u1 = new K(function (D0, O0) {
            A0.ready().then(function () {
              var N0 = A0._dbInfo;
              N0.db.transaction(function (QA) {
                w6(QA, N0, "SELECT key FROM " + N0.storeName, [], function (UA, JA) {
                  var OA = [];
                  for (var cA = 0; cA < JA.rows.length; cA++) {
                    OA.push(JA.rows.item(cA).key);
                  }
                  D0(OA);
                }, function (UA, JA) {
                  O0(JA);
                });
              });
            }).catch(O0);
          });
          H(u1, U1);
          return u1;
        }
        function o8(U1) {
          return new K(function (A0, u1) {
            U1.transaction(function (D0) {
              D0.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function (O0, N0) {
                var QA = [];
                for (var UA = 0; UA < N0.rows.length; UA++) {
                  QA.push(N0.rows.item(UA).name);
                }
                A0({
                  db: U1,
                  storeNames: QA
                });
              }, function (O0, N0) {
                u1(N0);
              });
            }, function (D0) {
              u1(D0);
            });
          });
        }
        function V2(U1, A0) {
          A0 = C.apply(this, arguments);
          var u1 = this.config();
          U1 = typeof U1 !== "function" && U1 || {};
          if (!U1.name) {
            U1.name = U1.name || u1.name;
            U1.storeName = U1.storeName || u1.storeName;
          }
          var D0 = this;
          var O0;
          if (!U1.name) {
            O0 = K.reject("Invalid arguments");
          } else {
            O0 = new K(function (N0) {
              var QA;
              if (U1.name === u1.name) {
                QA = D0._dbInfo.db;
              } else {
                QA = openDatabase(U1.name, "", "", 0);
              }
              if (!U1.storeName) {
                N0(o8(QA));
              } else {
                N0({
                  db: QA,
                  storeNames: [U1.storeName]
                });
              }
            }).then(function (N0) {
              return new K(function (QA, UA) {
                N0.db.transaction(function (JA) {
                  function OA(gQ) {
                    return new K(function (P9, H9) {
                      JA.executeSql("DROP TABLE IF EXISTS " + gQ, [], function () {
                        P9();
                      }, function (N9, T8) {
                        H9(T8);
                      });
                    });
                  }
                  var cA = [];
                  for (var G2 = 0, FQ = N0.storeNames.length; G2 < FQ; G2++) {
                    cA.push(OA(N0.storeNames[G2]));
                  }
                  K.all(cA).then(function () {
                    QA();
                  }).catch(function (gQ) {
                    UA(gQ);
                  });
                }, function (JA) {
                  UA(JA);
                });
              });
            });
          }
          H(O0, A0);
          return O0;
        }
        var p1 = {
          _driver: "webSQLStorage",
          _initStorage: EB,
          _support: s1(),
          iterate: p6,
          getItem: H3,
          setItem: F8,
          removeItem: z3,
          clear: c7,
          length: D3,
          key: g9,
          keys: N6,
          dropInstance: V2
        };
        function q1() {
          try {
            return typeof localStorage !== "undefined" && "setItem" in localStorage && !!localStorage.setItem;
          } catch (U1) {
            return false;
          }
        }
        function Q0(U1, A0) {
          var u1 = U1.name + "/";
          if (U1.storeName !== A0.storeName) {
            u1 += U1.storeName + "/";
          }
          return u1;
        }
        function h0() {
          var U1 = "_localforage_support_test";
          try {
            localStorage.setItem(U1, true);
            localStorage.removeItem(U1);
            return false;
          } catch (A0) {
            return true;
          }
        }
        function d0() {
          return !h0() || localStorage.length > 0;
        }
        function nA(U1) {
          var A0 = this;
          var u1 = {};
          if (U1) {
            for (var D0 in U1) {
              u1[D0] = U1[D0];
            }
          }
          u1.keyPrefix = Q0(U1, A0._defaultConfig);
          if (!d0()) {
            return K.reject();
          }
          A0._dbInfo = u1;
          u1.serializer = $6;
          return K.resolve();
        }
        function ZB(U1) {
          var A0 = this;
          var u1 = A0.ready().then(function () {
            var D0 = A0._dbInfo.keyPrefix;
            for (var O0 = localStorage.length - 1; O0 >= 0; O0--) {
              var N0 = localStorage.key(O0);
              if (N0.indexOf(D0) === 0) {
                localStorage.removeItem(N0);
              }
            }
          });
          H(u1, U1);
          return u1;
        }
        function OQ(U1, A0) {
          var u1 = this;
          U1 = D(U1);
          var D0 = u1.ready().then(function () {
            var O0 = u1._dbInfo;
            var N0 = localStorage.getItem(O0.keyPrefix + U1);
            if (N0) {
              N0 = O0.serializer.deserialize(N0);
            }
            return N0;
          });
          H(D0, A0);
          return D0;
        }
        function q9(U1, A0) {
          var u1 = this;
          var D0 = u1.ready().then(function () {
            var O0 = u1._dbInfo;
            var N0 = O0.keyPrefix;
            var QA = N0.length;
            var UA = localStorage.length;
            var JA = 1;
            for (var OA = 0; OA < UA; OA++) {
              var cA = localStorage.key(OA);
              if (cA.indexOf(N0) !== 0) {
                continue;
              }
              var G2 = localStorage.getItem(cA);
              if (G2) {
                G2 = O0.serializer.deserialize(G2);
              }
              G2 = U1(G2, cA.substring(QA), JA++);
              if (G2 !== undefined) {
                return G2;
              }
            }
          });
          H(D0, A0);
          return D0;
        }
        function A4(U1, A0) {
          var u1 = this;
          var D0 = u1.ready().then(function () {
            var O0 = u1._dbInfo;
            var N0;
            try {
              N0 = localStorage.key(U1);
            } catch (QA) {
              N0 = null;
            }
            if (N0) {
              N0 = N0.substring(O0.keyPrefix.length);
            }
            return N0;
          });
          H(D0, A0);
          return D0;
        }
        function HQ(U1) {
          var A0 = this;
          var u1 = A0.ready().then(function () {
            var D0 = A0._dbInfo;
            var O0 = localStorage.length;
            var N0 = [];
            for (var QA = 0; QA < O0; QA++) {
              var UA = localStorage.key(QA);
              if (UA.indexOf(D0.keyPrefix) === 0) {
                N0.push(UA.substring(D0.keyPrefix.length));
              }
            }
            return N0;
          });
          H(u1, U1);
          return u1;
        }
        function D4(U1) {
          var A0 = this;
          var u1 = A0.keys().then(function (D0) {
            return D0.length;
          });
          H(u1, U1);
          return u1;
        }
        function v4(U1, A0) {
          var u1 = this;
          U1 = D(U1);
          var D0 = u1.ready().then(function () {
            var O0 = u1._dbInfo;
            localStorage.removeItem(O0.keyPrefix + U1);
          });
          H(D0, A0);
          return D0;
        }
        function K9(U1, A0, u1) {
          var D0 = this;
          U1 = D(U1);
          var O0 = D0.ready().then(function () {
            if (A0 === undefined) {
              A0 = null;
            }
            var N0 = A0;
            return new K(function (QA, UA) {
              var JA = D0._dbInfo;
              JA.serializer.serialize(A0, function (OA, cA) {
                if (cA) {
                  UA(cA);
                } else {
                  try {
                    localStorage.setItem(JA.keyPrefix + U1, OA);
                    QA(N0);
                  } catch (G2) {
                    if (G2.name === "QuotaExceededError" || G2.name === "NS_ERROR_DOM_QUOTA_REACHED") {
                      UA(G2);
                    }
                    UA(G2);
                  }
                }
              });
            });
          });
          H(O0, u1);
          return O0;
        }
        function GQ(U1, A0) {
          A0 = C.apply(this, arguments);
          U1 = typeof U1 !== "function" && U1 || {};
          if (!U1.name) {
            var u1 = this.config();
            U1.name = U1.name || u1.name;
            U1.storeName = U1.storeName || u1.storeName;
          }
          var D0 = this;
          var O0;
          if (!U1.name) {
            O0 = K.reject("Invalid arguments");
          } else {
            O0 = new K(function (N0) {
              if (!U1.storeName) {
                N0(U1.name + "/");
              } else {
                N0(Q0(U1, D0._defaultConfig));
              }
            }).then(function (N0) {
              for (var QA = localStorage.length - 1; QA >= 0; QA--) {
                var UA = localStorage.key(QA);
                if (UA.indexOf(N0) === 0) {
                  localStorage.removeItem(UA);
                }
              }
            });
          }
          H(O0, A0);
          return O0;
        }
        var B4 = {
          _driver: "localStorageWrapper",
          _initStorage: nA,
          _support: q1(),
          iterate: q9,
          getItem: OQ,
          setItem: K9,
          removeItem: v4,
          clear: ZB,
          length: D4,
          key: A4,
          keys: HQ,
          dropInstance: GQ
        };
        var T1 = function U1(A0, u1) {
          return A0 === u1 || typeof A0 === "number" && typeof u1 === "number" && isNaN(A0) && isNaN(u1);
        };
        var b1 = function U1(A0, u1) {
          var D0 = A0.length;
          var O0 = 0;
          while (O0 < D0) {
            if (T1(A0[O0], u1)) {
              return true;
            }
            O0++;
          }
          return false;
        };
        var w0 = Array.isArray || function (U1) {
          return Object.prototype.toString.call(U1) === "[object Array]";
        };
        var _0 = {};
        var U0 = {};
        var g0 = {
          INDEXEDDB: y1,
          WEBSQL: p1,
          LOCALSTORAGE: B4
        };
        var VA = [g0.INDEXEDDB._driver, g0.WEBSQL._driver, g0.LOCALSTORAGE._driver];
        var o0 = ["dropInstance"];
        var YA = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(o0);
        var t0 = {
          description: "",
          driver: VA.slice(),
          name: "localforage",
          size: 4980736,
          storeName: "keyvaluepairs",
          version: 1
        };
        function HA(U1, A0) {
          U1[A0] = function () {
            var u1 = arguments;
            return U1.ready().then(function () {
              return U1[A0].apply(U1, u1);
            });
          };
        }
        function $B() {
          for (var U1 = 1; U1 < arguments.length; U1++) {
            var A0 = arguments[U1];
            if (A0) {
              for (var u1 in A0) {
                if (A0.hasOwnProperty(u1)) {
                  if (w0(A0[u1])) {
                    arguments[0][u1] = A0[u1].slice();
                  } else {
                    arguments[0][u1] = A0[u1];
                  }
                }
              }
            }
          }
          return arguments[0];
        }
        var O2 = function () {
          function U1(A0) {
            W(this, U1);
            for (var u1 in g0) {
              if (g0.hasOwnProperty(u1)) {
                var D0 = g0[u1];
                var O0 = D0._driver;
                this[u1] = O0;
                if (!_0[O0]) {
                  this.defineDriver(D0);
                }
              }
            }
            this._defaultConfig = $B({}, t0);
            this._config = $B({}, this._defaultConfig, A0);
            this._driverSet = null;
            this._initDriver = null;
            this._ready = false;
            this._dbInfo = null;
            this._wrapLibraryMethodsWithReady();
            this.setDriver(this._config.driver).catch(function () {});
          }
          U1.prototype.config = function A0(u1) {
            if ((typeof u1 === "undefined" ? "undefined" : I(u1)) === "object") {
              if (this._ready) {
                return new Error("Can't call config() after localforage has been used.");
              }
              for (var D0 in u1) {
                if (D0 === "storeName") {
                  u1[D0] = u1[D0].replace(/\W/g, "_");
                }
                if (D0 === "version" && typeof u1[D0] !== "number") {
                  return new Error("Database version must be a number.");
                }
                this._config[D0] = u1[D0];
              }
              if ("driver" in u1 && u1.driver) {
                return this.setDriver(this._config.driver);
              }
              return true;
            } else if (typeof u1 === "string") {
              return this._config[u1];
            } else {
              return this._config;
            }
          };
          U1.prototype.defineDriver = function A0(u1, D0, O0) {
            var N0 = new K(function (QA, UA) {
              try {
                var JA = u1._driver;
                var OA = new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
                if (!u1._driver) {
                  UA(OA);
                  return;
                }
                var cA = YA.concat("_initStorage");
                for (var G2 = 0, FQ = cA.length; G2 < FQ; G2++) {
                  var gQ = cA[G2];
                  var P9 = !b1(o0, gQ);
                  if ((P9 || u1[gQ]) && typeof u1[gQ] !== "function") {
                    UA(OA);
                    return;
                  }
                }
                var H9 = function T8() {
                  var C3 = function jZ(BG) {
                    return function () {
                      var Q9 = new Error("Method " + BG + " is not implemented by the current driver");
                      var GW = K.reject(Q9);
                      H(GW, arguments[arguments.length - 1]);
                      return GW;
                    };
                  };
                  for (var U3 = 0, FJ = o0.length; U3 < FJ; U3++) {
                    var M7 = o0[U3];
                    if (!u1[M7]) {
                      u1[M7] = C3(M7);
                    }
                  }
                };
                H9();
                var N9 = function T8(C3) {
                  if (_0[JA]) {
                    console.info("Redefining LocalForage driver: " + JA);
                  }
                  _0[JA] = u1;
                  U0[JA] = C3;
                  QA();
                };
                if ("_support" in u1) {
                  if (u1._support && typeof u1._support === "function") {
                    u1._support().then(N9, UA);
                  } else {
                    N9(!!u1._support);
                  }
                } else {
                  N9(true);
                }
              } catch (T8) {
                UA(T8);
              }
            });
            z(N0, D0, O0);
            return N0;
          };
          U1.prototype.driver = function A0() {
            return this._driver || null;
          };
          U1.prototype.getDriver = function A0(u1, D0, O0) {
            var N0 = _0[u1] ? K.resolve(_0[u1]) : K.reject(new Error("Driver not found."));
            z(N0, D0, O0);
            return N0;
          };
          U1.prototype.getSerializer = function A0(u1) {
            var D0 = K.resolve($6);
            z(D0, u1);
            return D0;
          };
          U1.prototype.ready = function A0(u1) {
            var D0 = this;
            var O0 = D0._driverSet.then(function () {
              if (D0._ready === null) {
                D0._ready = D0._initDriver();
              }
              return D0._ready;
            });
            z(O0, u1, u1);
            return O0;
          };
          U1.prototype.setDriver = function A0(u1, D0, O0) {
            var N0 = this;
            if (!w0(u1)) {
              u1 = [u1];
            }
            var QA = this._getSupportedDrivers(u1);
            function UA() {
              N0._config.driver = N0.driver();
            }
            function JA(G2) {
              N0._extend(G2);
              UA();
              N0._ready = N0._initStorage(N0._config);
              return N0._ready;
            }
            function OA(G2) {
              return function () {
                var FQ = 0;
                function gQ() {
                  while (FQ < G2.length) {
                    var P9 = G2[FQ];
                    FQ++;
                    N0._dbInfo = null;
                    N0._ready = null;
                    return N0.getDriver(P9).then(JA).catch(gQ);
                  }
                  UA();
                  var H9 = new Error("No available storage method found.");
                  N0._driverSet = K.reject(H9);
                  return N0._driverSet;
                }
                return gQ();
              };
            }
            var cA = this._driverSet !== null ? this._driverSet.catch(function () {
              return K.resolve();
            }) : K.resolve();
            this._driverSet = cA.then(function () {
              var G2 = QA[0];
              N0._dbInfo = null;
              N0._ready = null;
              return N0.getDriver(G2).then(function (FQ) {
                N0._driver = FQ._driver;
                UA();
                N0._wrapLibraryMethodsWithReady();
                N0._initDriver = OA(QA);
              });
            }).catch(function () {
              UA();
              var G2 = new Error("No available storage method found.");
              N0._driverSet = K.reject(G2);
              return N0._driverSet;
            });
            z(this._driverSet, D0, O0);
            return this._driverSet;
          };
          U1.prototype.supports = function A0(u1) {
            return !!U0[u1];
          };
          U1.prototype._extend = function A0(u1) {
            $B(this, u1);
          };
          U1.prototype._getSupportedDrivers = function A0(u1) {
            var D0 = [];
            for (var O0 = 0, N0 = u1.length; O0 < N0; O0++) {
              var QA = u1[O0];
              if (this.supports(QA)) {
                D0.push(QA);
              }
            }
            return D0;
          };
          U1.prototype._wrapLibraryMethodsWithReady = function A0() {
            for (var u1 = 0, D0 = YA.length; u1 < D0; u1++) {
              HA(this, YA[u1]);
            }
          };
          U1.prototype.createInstance = function A0(u1) {
            return new U1(u1);
          };
          return U1;
        }();
        var P2 = new O2();
        G.exports = P2;
      }, {
        "3": 3
      }]
    }, {}, [4])(4);
  });
}