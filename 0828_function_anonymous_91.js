$l => {
  var G6Q = $l && $l.__awaiter || function (A, B, Q, Z) {
    function G(Y) {
      if (Y instanceof Q) {
        return Y;
      } else {
        return new Q(function (I) {
          I(Y);
        });
      }
    }
    return new (Q ||= Promise)(function (Y, I) {
      function W(F) {
        try {
          X(Z.next(F));
        } catch (V) {
          I(V);
        }
      }
      function J(F) {
        try {
          X(Z.throw(F));
        } catch (V) {
          I(V);
        }
      }
      function X(F) {
        if (F.done) {
          Y(F.value);
        } else {
          G(F.value).then(W, J);
        }
      }
      X((Z = Z.apply(A, B || [])).next());
    });
  };
  Object.defineProperty($l, "__esModule", {
    value: true
  });
  $l._fetchTxtRecords = undefined;
  var Y6Q = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]);
  var I6Q = "https://cloudflare-dns.com/dns-query";
  var W6Q = ["i", "e", "d"];
  var J6Q = 200;
  function X6Q(A) {
    return G6Q(this, undefined, undefined, function* () {
      let B = yield A(I6Q, {
        method: "POST",
        headers: {
          "Content-Type": "application/dns-message",
          Accept: "application/dns-message"
        },
        body: Y6Q
      });
      if (!B.ok) {
        let G = new Error("Failed to fetch TXT records from DNS");
        G.name = "DnsTxtFetchError";
        throw G;
      }
      let Q = yield B.arrayBuffer();
      let Z = new Uint8Array(Q);
      return F6Q(Z);
    });
  }
  $l._fetchTxtRecords = X6Q;
  function F6Q(A) {
    let B = A.findIndex((Z, G) => G < J6Q && String.fromCharCode(Z) === "=" && W6Q.includes(String.fromCharCode(A[G - 1])));
    if (B === -1) {
      let Z = new Error("Failed to parse TXT records from DNS");
      Z.name = "DnsTxtParseError";
      throw Z;
    }
    let Q = "";
    for (let Z = B - 1; Z < A.length; Z++) {
      Q += String.fromCharCode(A[Z]);
    }
    return Q.split(",");
  }
}