(ab7, jfB) => {
  var YJ = Hh1();
  jfB.exports = _I1;
  function _I1() {}
  _I1.prototype = Object.create(Object.prototype, {
    _url: {
      get: function () {
        return new YJ(this.href);
      }
    },
    protocol: {
      get: function () {
        var A = this._url;
        if (A && A.scheme) {
          return A.scheme + ":";
        } else {
          return ":";
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute()) {
          A = A.replace(/:+$/, "");
          A = A.replace(/[^-+\.a-zA-Z0-9]/g, YJ.percentEncode);
          if (A.length > 0) {
            Q.scheme = A;
            B = Q.toString();
          }
        }
        this.href = B;
      }
    },
    host: {
      get: function () {
        var A = this._url;
        if (A.isAbsolute() && A.isAuthorityBased()) {
          return A.host + (A.port ? ":" + A.port : "");
        } else {
          return "";
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute() && Q.isAuthorityBased()) {
          A = A.replace(/[^-+\._~!$&'()*,;:=a-zA-Z0-9]/g, YJ.percentEncode);
          if (A.length > 0) {
            Q.host = A;
            delete Q.port;
            B = Q.toString();
          }
        }
        this.href = B;
      }
    },
    hostname: {
      get: function () {
        var A = this._url;
        if (A.isAbsolute() && A.isAuthorityBased()) {
          return A.host;
        } else {
          return "";
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute() && Q.isAuthorityBased()) {
          A = A.replace(/^\/+/, "");
          A = A.replace(/[^-+\._~!$&'()*,;:=a-zA-Z0-9]/g, YJ.percentEncode);
          if (A.length > 0) {
            Q.host = A;
            B = Q.toString();
          }
        }
        this.href = B;
      }
    },
    port: {
      get: function () {
        var A = this._url;
        if (A.isAbsolute() && A.isAuthorityBased() && A.port !== undefined) {
          return A.port;
        } else {
          return "";
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute() && Q.isAuthorityBased()) {
          A = "" + A;
          A = A.replace(/[^0-9].*$/, "");
          A = A.replace(/^0+/, "");
          if (A.length === 0) {
            A = "0";
          }
          if (parseInt(A, 10) <= 65535) {
            Q.port = A;
            B = Q.toString();
          }
        }
        this.href = B;
      }
    },
    pathname: {
      get: function () {
        var A = this._url;
        if (A.isAbsolute() && A.isHierarchical()) {
          return A.path;
        } else {
          return "";
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute() && Q.isHierarchical()) {
          if (A.charAt(0) !== "/") {
            A = "/" + A;
          }
          A = A.replace(/[^-+\._~!$&'()*,;:=@\/a-zA-Z0-9]/g, YJ.percentEncode);
          Q.path = A;
          B = Q.toString();
        }
        this.href = B;
      }
    },
    search: {
      get: function () {
        var A = this._url;
        if (A.isAbsolute() && A.isHierarchical() && A.query !== undefined) {
          return "?" + A.query;
        } else {
          return "";
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute() && Q.isHierarchical()) {
          if (A.charAt(0) === "?") {
            A = A.substring(1);
          }
          A = A.replace(/[^-+\._~!$&'()*,;:=@\/?a-zA-Z0-9]/g, YJ.percentEncode);
          Q.query = A;
          B = Q.toString();
        }
        this.href = B;
      }
    },
    hash: {
      get: function () {
        var A = this._url;
        if (A == null || A.fragment == null || A.fragment === "") {
          return "";
        } else {
          return "#" + A.fragment;
        }
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (A.charAt(0) === "#") {
          A = A.substring(1);
        }
        A = A.replace(/[^-+\._~!$&'()*,;:=@\/?a-zA-Z0-9]/g, YJ.percentEncode);
        Q.fragment = A;
        B = Q.toString();
        this.href = B;
      }
    },
    username: {
      get: function () {
        var A = this._url;
        return A.username || "";
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute()) {
          A = A.replace(/[\x00-\x1F\x7F-\uFFFF "#<>?`\/@\\:]/g, YJ.percentEncode);
          Q.username = A;
          B = Q.toString();
        }
        this.href = B;
      }
    },
    password: {
      get: function () {
        var A = this._url;
        return A.password || "";
      },
      set: function (A) {
        var B = this.href;
        var Q = new YJ(B);
        if (Q.isAbsolute()) {
          if (A === "") {
            Q.password = null;
          } else {
            A = A.replace(/[\x00-\x1F\x7F-\uFFFF "#<>?`\/@\\]/g, YJ.percentEncode);
            Q.password = A;
          }
          B = Q.toString();
        }
        this.href = B;
      }
    },
    origin: {
      get: function () {
        var A = this._url;
        if (A == null) {
          return "";
        }
        function B(Q) {
          var Z = [A.scheme, A.host, +A.port || Q];
          return Z[0] + "://" + Z[1] + (Z[2] === Q ? "" : ":" + Z[2]);
        }
        switch (A.scheme) {
          case "ftp":
            return B(21);
          case "gopher":
            return B(70);
          case "http":
          case "ws":
            return B(80);
          case "https":
          case "wss":
            return B(443);
          default:
            return A.scheme + "://";
        }
      }
    }
  });
  _I1._inherit = function (A) {
    Object.getOwnPropertyNames(_I1.prototype).forEach(function (B) {
      if (B === "constructor" || B === "href") {
        return;
      }
      var Q = Object.getOwnPropertyDescriptor(_I1.prototype, B);
      Object.defineProperty(A, B, Q);
    });
  };
}