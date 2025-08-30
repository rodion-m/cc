Pa => {
  var EQ4 = Pa && Pa.__importDefault || function (A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  };
  Object.defineProperty(Pa, "__esModule", {
    value: true
  });
  Pa.parseProxyResponse = undefined;
  var $Q4 = EQ4(K21());
  var j$1 = $Q4.default("https-proxy-agent:parse-proxy-response");
  function wQ4(A) {
    return new Promise((B, Q) => {
      let Z = 0;
      let G = [];
      function Y() {
        let F = A.read();
        if (F) {
          X(F);
        } else {
          A.once("readable", Y);
        }
      }
      function I() {
        A.removeListener("end", W);
        A.removeListener("error", J);
        A.removeListener("readable", Y);
      }
      function W() {
        I();
        j$1("onend");
        Q(new Error("Proxy connection ended before receiving CONNECT response"));
      }
      function J(F) {
        I();
        j$1("onerror %o", F);
        Q(F);
      }
      function X(F) {
        G.push(F);
        Z += F.length;
        let V = Buffer.concat(G, Z);
        let K = V.indexOf(`\r
\r
`);
        if (K === -1) {
          j$1("have not received end of HTTP headers yet...");
          Y();
          return;
        }
        let H = V.slice(0, K).toString("ascii").split(`\r
`);
        let z = H.shift();
        if (!z) {
          A.destroy();
          return Q(new Error("No header received from proxy CONNECT response"));
        }
        let D = z.split(" ");
        let C = +D[1];
        let w = D.slice(2).join(" ");
        let L = {};
        for (let N of H) {
          if (!N) {
            continue;
          }
          let T = N.indexOf(":");
          if (T === -1) {
            A.destroy();
            return Q(new Error(`Invalid header from proxy CONNECT response: "${N}"`));
          }
          let M = N.slice(0, T).toLowerCase();
          let P = N.slice(T + 1).trimStart();
          let _ = L[M];
          if (typeof _ === "string") {
            L[M] = [_, P];
          } else if (Array.isArray(_)) {
            _.push(P);
          } else {
            L[M] = P;
          }
        }
        j$1("got proxy server response: %o %o", z, L);
        I();
        B({
          connect: {
            statusCode: C,
            statusText: w,
            headers: L
          },
          buffered: V
        });
      }
      A.on("error", J);
      A.on("end", W);
      Y();
    });
  }
  Pa.parseProxyResponse = wQ4;
}