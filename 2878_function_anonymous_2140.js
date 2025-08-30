(K_B, H_B) => {
  (function () {
    var A;
    var B;
    var Q;
    B = J_B();
    Q = V_B();
    H_B.exports = A = function () {
      class Z {
        constructor() {
          var G;
          this.defaultParams = {
            "canonical-form": false,
            "cdata-sections": false,
            comments: false,
            "datatype-normalization": false,
            "element-content-whitespace": true,
            entities: true,
            "error-handler": new B(),
            infoset: true,
            "validate-if-schema": false,
            namespaces: true,
            "namespace-declarations": true,
            "normalize-characters": false,
            "schema-location": "",
            "schema-type": "",
            "split-cdata-sections": true,
            validate: false,
            "well-formed": true
          };
          this.params = G = Object.create(this.defaultParams);
        }
        getParameter(G) {
          if (this.params.hasOwnProperty(G)) {
            return this.params[G];
          } else {
            return null;
          }
        }
        canSetParameter(G, Y) {
          return true;
        }
        setParameter(G, Y) {
          if (Y != null) {
            return this.params[G] = Y;
          } else {
            return delete this.params[G];
          }
        }
      }
      Object.defineProperty(Z.prototype, "parameterNames", {
        get: function () {
          return new Q(Object.keys(this.defaultParams));
        }
      });
      return Z;
    }.call(this);
  }).call(K_B);
}