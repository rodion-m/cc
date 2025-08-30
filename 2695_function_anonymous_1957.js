iEB => {
  Object.defineProperty(iEB, "__esModule", {
    value: true
  });
  iEB.parseUri = X45;
  iEB.splitHostPort = F45;
  iEB.combineHostPort = V45;
  iEB.uriToString = K45;
  var J45 = /^(?:([A-Za-z0-9+.-]+):)?(?:\/\/([^/]*)\/)?(.+)$/;
  function X45(A) {
    let B = J45.exec(A);
    if (B === null) {
      return null;
    }
    return {
      scheme: B[1],
      authority: B[2],
      path: B[3]
    };
  }
  var pEB = /^\d+$/;
  function F45(A) {
    if (A.startsWith("[")) {
      let B = A.indexOf("]");
      if (B === -1) {
        return null;
      }
      let Q = A.substring(1, B);
      if (Q.indexOf(":") === -1) {
        return null;
      }
      if (A.length > B + 1) {
        if (A[B + 1] === ":") {
          let Z = A.substring(B + 2);
          if (pEB.test(Z)) {
            return {
              host: Q,
              port: +Z
            };
          } else {
            return null;
          }
        } else {
          return null;
        }
      } else {
        return {
          host: Q
        };
      }
    } else {
      let B = A.split(":");
      if (B.length === 2) {
        if (pEB.test(B[1])) {
          return {
            host: B[0],
            port: +B[1]
          };
        } else {
          return null;
        }
      } else {
        return {
          host: A
        };
      }
    }
  }
  function V45(A) {
    if (A.port === undefined) {
      return A.host;
    } else if (A.host.includes(":")) {
      return `[${A.host}]:${A.port}`;
    } else {
      return `${A.host}:${A.port}`;
    }
  }
  function K45(A) {
    let B = "";
    if (A.scheme !== undefined) {
      B += A.scheme + ":";
    }
    if (A.authority !== undefined) {
      B += "//" + A.authority + "/";
    }
    B += A.path;
    return B;
  }
}