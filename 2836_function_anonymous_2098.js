(BM7, iSB) => {
  var gb1 = _4();
  b5();
  var pSB = iSB.exports = gb1.pem = gb1.pem || {};
  pSB.encode = function (A, B) {
    B = B || {};
    var Q = `${"-----BEGIN " + A.type}-----\r
`;
    var Z;
    if (A.procType) {
      Z = {
        name: "Proc-Type",
        values: [String(A.procType.version), A.procType.type]
      };
      Q += hb1(Z);
    }
    if (A.contentDomain) {
      Z = {
        name: "Content-Domain",
        values: [A.contentDomain]
      };
      Q += hb1(Z);
    }
    if (A.dekInfo) {
      Z = {
        name: "DEK-Info",
        values: [A.dekInfo.algorithm]
      };
      if (A.dekInfo.parameters) {
        Z.values.push(A.dekInfo.parameters);
      }
      Q += hb1(Z);
    }
    if (A.headers) {
      for (var G = 0; G < A.headers.length; ++G) {
        Q += hb1(A.headers[G]);
      }
    }
    if (A.procType) {
      Q += `\r
`;
    }
    Q += `${gb1.util.encode64(A.body, B.maxline || 64)}\r
`;
    Q += `${"-----END " + A.type}-----\r
`;
    return Q;
  };
  pSB.decode = function (A) {
    var B = [];
    var Q = /\s*-----BEGIN ([A-Z0-9- ]+)-----\r?\n?([\x21-\x7e\s]+?(?:\r?\n\r?\n))?([:A-Za-z0-9+\/=\s]+?)-----END \1-----/g;
    var Z = /([\x21-\x7e]+):\s*([\x21-\x7e\s^:]+)/;
    var G = /\r?\n/;
    var Y;
    while (true) {
      Y = Q.exec(A);
      if (!Y) {
        break;
      }
      var I = Y[1];
      if (I === "NEW CERTIFICATE REQUEST") {
        I = "CERTIFICATE REQUEST";
      }
      var W = {
        type: I,
        procType: null,
        contentDomain: null,
        dekInfo: null,
        headers: [],
        body: gb1.util.decode64(Y[3])
      };
      B.push(W);
      if (!Y[2]) {
        continue;
      }
      var J = Y[2].split(G);
      var X = 0;
      while (Y && X < J.length) {
        var F = J[X].replace(/\s+$/, "");
        for (var V = X + 1; V < J.length; ++V) {
          var K = J[V];
          if (!/\s/.test(K[0])) {
            break;
          }
          F += K;
          X = V;
        }
        Y = F.match(Z);
        if (Y) {
          var H = {
            name: Y[1],
            values: []
          };
          var z = Y[2].split(",");
          for (var D = 0; D < z.length; ++D) {
            H.values.push(iV5(z[D]));
          }
          if (!W.procType) {
            if (H.name !== "Proc-Type") {
              throw new Error("Invalid PEM formatted message. The first encapsulated header must be \"Proc-Type\".");
            } else if (H.values.length !== 2) {
              throw new Error("Invalid PEM formatted message. The \"Proc-Type\" header must have two subfields.");
            }
            W.procType = {
              version: z[0],
              type: z[1]
            };
          } else if (!W.contentDomain && H.name === "Content-Domain") {
            W.contentDomain = z[0] || "";
          } else if (!W.dekInfo && H.name === "DEK-Info") {
            if (H.values.length === 0) {
              throw new Error("Invalid PEM formatted message. The \"DEK-Info\" header must have at least one subfield.");
            }
            W.dekInfo = {
              algorithm: z[0],
              parameters: z[1] || null
            };
          } else {
            W.headers.push(H);
          }
        }
        ++X;
      }
      if (W.procType === "ENCRYPTED" && !W.dekInfo) {
        throw new Error("Invalid PEM formatted message. The \"DEK-Info\" header must be present if \"Proc-Type\" is \"ENCRYPTED\".");
      }
    }
    if (B.length === 0) {
      throw new Error("Invalid PEM formatted message.");
    }
    return B;
  };
  function hb1(A) {
    var B = A.name + ": ";
    var Q = [];
    function Z(J, X) {
      return " " + X;
    }
    for (var G = 0; G < A.values.length; ++G) {
      Q.push(A.values[G].replace(/^(\S+\r\n)/, Z));
    }
    B += `${Q.join(",")}\r
`;
    var Y = 0;
    var I = -1;
    for (var G = 0; G < B.length; ++G, ++Y) {
      if (Y > 65 && I !== -1) {
        var W = B[I];
        if (W === ",") {
          ++I;
          B = `${B.substr(0, I)}\r
 ${B.substr(I)}`;
        } else {
          B = `${B.substr(0, I)}\r
${W}${B.substr(I + 1)}`;
        }
        Y = G - I - 1;
        I = -1;
        ++G;
      } else if (B[G] === " " || B[G] === "\t" || B[G] === ",") {
        I = G;
      }
    }
    return B;
  }
  function iV5(A) {
    return A.replace(/^\s+/, "");
  }
}