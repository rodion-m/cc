Oi0 => {
  Object.defineProperty(Oi0, "__esModule", {
    value: true
  });
  var uOQ = EA();
  function fV1(...A) {
    uOQ.logger.log("[https-proxy-agent:parse-proxy-response]", ...A);
  }
  function mOQ(A) {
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
        fV1("onend");
        Q(new Error("Proxy connection ended before receiving CONNECT response"));
      }
      function J(F) {
        I();
        fV1("onerror %o", F);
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
          fV1("have not received end of HTTP headers yet...");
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
        fV1("got proxy server response: %o %o", z, L);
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
  Oi0.parseProxyResponse = mOQ;
}