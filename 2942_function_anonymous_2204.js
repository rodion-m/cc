(cb7, CfB) => {
  CfB.exports = EX;
  function EX(A) {
    if (!A) {
      return Object.create(EX.prototype);
    }
    this.url = A.replace(/^[ \t\n\r\f]+|[ \t\n\r\f]+$/g, "");
    var B = EX.pattern.exec(this.url);
    if (B) {
      if (B[2]) {
        this.scheme = B[2];
      }
      if (B[4]) {
        var Q = B[4].match(EX.userinfoPattern);
        if (Q) {
          this.username = Q[1];
          this.password = Q[3];
          B[4] = B[4].substring(Q[0].length);
        }
        if (B[4].match(EX.portPattern)) {
          var Z = B[4].lastIndexOf(":");
          this.host = B[4].substring(0, Z);
          this.port = B[4].substring(Z + 1);
        } else {
          this.host = B[4];
        }
      }
      if (B[5]) {
        this.path = B[5];
      }
      if (B[6]) {
        this.query = B[7];
      }
      if (B[8]) {
        this.fragment = B[9];
      }
    }
  }
  EX.pattern = /^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/;
  EX.userinfoPattern = /^([^@:]*)(:([^@]*))?@/;
  EX.portPattern = /:\d+$/;
  EX.authorityPattern = /^[^:\/?#]+:\/\//;
  EX.hierarchyPattern = /^[^:\/?#]+:\//;
  EX.percentEncode = function A(B) {
    var Q = B.charCodeAt(0);
    if (Q < 256) {
      return "%" + Q.toString(16);
    } else {
      throw Error("can't percent-encode codepoints > 255 yet");
    }
  };
  EX.prototype = {
    constructor: EX,
    isAbsolute: function () {
      return !!this.scheme;
    },
    isAuthorityBased: function () {
      return EX.authorityPattern.test(this.url);
    },
    isHierarchical: function () {
      return EX.hierarchyPattern.test(this.url);
    },
    toString: function () {
      var A = "";
      if (this.scheme !== undefined) {
        A += this.scheme + ":";
      }
      if (this.isAbsolute()) {
        A += "//";
        if (this.username || this.password) {
          A += this.username || "";
          if (this.password) {
            A += ":" + this.password;
          }
          A += "@";
        }
        if (this.host) {
          A += this.host;
        }
      }
      if (this.port !== undefined) {
        A += ":" + this.port;
      }
      if (this.path !== undefined) {
        A += this.path;
      }
      if (this.query !== undefined) {
        A += "?" + this.query;
      }
      if (this.fragment !== undefined) {
        A += "#" + this.fragment;
      }
      return A;
    },
    resolve: function (A) {
      var B = this;
      var Q = new EX(A);
      var Z = new EX();
      if (Q.scheme !== undefined) {
        Z.scheme = Q.scheme;
        Z.username = Q.username;
        Z.password = Q.password;
        Z.host = Q.host;
        Z.port = Q.port;
        Z.path = Y(Q.path);
        Z.query = Q.query;
      } else {
        Z.scheme = B.scheme;
        if (Q.host !== undefined) {
          Z.username = Q.username;
          Z.password = Q.password;
          Z.host = Q.host;
          Z.port = Q.port;
          Z.path = Y(Q.path);
          Z.query = Q.query;
        } else {
          Z.username = B.username;
          Z.password = B.password;
          Z.host = B.host;
          Z.port = B.port;
          if (!Q.path) {
            Z.path = B.path;
            if (Q.query !== undefined) {
              Z.query = Q.query;
            } else {
              Z.query = B.query;
            }
          } else {
            if (Q.path.charAt(0) === "/") {
              Z.path = Y(Q.path);
            } else {
              Z.path = G(B.path, Q.path);
              Z.path = Y(Z.path);
            }
            Z.query = Q.query;
          }
        }
      }
      Z.fragment = Q.fragment;
      return Z.toString();
      function G(I, W) {
        if (B.host !== undefined && !B.path) {
          return "/" + W;
        }
        var J = I.lastIndexOf("/");
        if (J === -1) {
          return W;
        } else {
          return I.substring(0, J + 1) + W;
        }
      }
      function Y(I) {
        if (!I) {
          return I;
        }
        var W = "";
        while (I.length > 0) {
          if (I === "." || I === "..") {
            I = "";
            break;
          }
          var J = I.substring(0, 2);
          var X = I.substring(0, 3);
          var F = I.substring(0, 4);
          if (X === "../") {
            I = I.substring(3);
          } else if (J === "./") {
            I = I.substring(2);
          } else if (X === "/./") {
            I = "/" + I.substring(3);
          } else if (J === "/." && I.length === 2) {
            I = "/";
          } else if (F === "/../" || X === "/.." && I.length === 3) {
            I = "/" + I.substring(4);
            W = W.replace(/\/?[^\/]*$/, "");
          } else {
            var V = I.match(/(\/?([^\/]*))/)[0];
            W += V;
            I = I.substring(V.length);
          }
        }
        return W;
      }
    }
  };
}