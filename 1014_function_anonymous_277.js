Vn0 => {
  var {
    _optionalChain: eq
  } = EA();
  Object.defineProperty(Vn0, "__esModule", {
    value: true
  });
  var Hp1 = X1("url");
  var XTQ = Tf();
  function FTQ(A) {
    let {
      protocol: B,
      hostname: Q,
      port: Z
    } = Fn0(A);
    let G = A.path ? A.path : "/";
    return `${B}//${Q}${Z}${G}`;
  }
  function Xn0(A) {
    let {
      protocol: B,
      hostname: Q,
      port: Z
    } = Fn0(A);
    let G = A.pathname || "/";
    let Y = A.auth ? VTQ(A.auth) : "";
    return `${B}//${Y}${Q}${Z}${G}`;
  }
  function VTQ(A) {
    let [B, Q] = A.split(":");
    return `${B ? "[Filtered]" : ""}:${Q ? "[Filtered]" : ""}@`;
  }
  function KTQ(A, B, Q) {
    if (!A) {
      return A;
    }
    let [Z, G] = A.split(" ");
    if (B.host && !B.protocol) {
      B.protocol = eq([Q, "optionalAccess", Y => Y.agent, "optionalAccess", Y => Y.protocol]);
      G = Xn0(B);
    }
    if (eq([G, "optionalAccess", Y => Y.startsWith, "call", Y => Y("///")])) {
      G = G.slice(2);
    }
    return `${Z} ${G}`;
  }
  function zp1(A) {
    let B = {
      protocol: A.protocol,
      hostname: typeof A.hostname === "string" && A.hostname.startsWith("[") ? A.hostname.slice(1, -1) : A.hostname,
      hash: A.hash,
      search: A.search,
      pathname: A.pathname,
      path: `${A.pathname || ""}${A.search || ""}`,
      href: A.href
    };
    if (A.port !== "") {
      B.port = Number(A.port);
    }
    if (A.username || A.password) {
      B.auth = `${A.username}:${A.password}`;
    }
    return B;
  }
  function HTQ(A, B) {
    let Q;
    let Z;
    if (typeof B[B.length - 1] === "function") {
      Q = B.pop();
    }
    if (typeof B[0] === "string") {
      Z = zp1(new Hp1.URL(B[0]));
    } else if (B[0] instanceof Hp1.URL) {
      Z = zp1(B[0]);
    } else {
      Z = B[0];
      try {
        let G = new Hp1.URL(Z.path || "", `${Z.protocol || "http:"}//${Z.hostname}`);
        Z = {
          pathname: G.pathname,
          search: G.search,
          hash: G.hash,
          ...Z
        };
      } catch (G) {}
    }
    if (B.length === 2) {
      Z = {
        ...Z,
        ...B[1]
      };
    }
    if (Z.protocol === undefined) {
      if (XTQ.NODE_VERSION.major > 8) {
        Z.protocol = eq([eq([A, "optionalAccess", G => G.globalAgent]), "optionalAccess", G => G.protocol]) || eq([Z.agent, "optionalAccess", G => G.protocol]) || eq([Z._defaultAgent, "optionalAccess", G => G.protocol]);
      } else {
        Z.protocol = eq([Z.agent, "optionalAccess", G => G.protocol]) || eq([Z._defaultAgent, "optionalAccess", G => G.protocol]) || eq([eq([A, "optionalAccess", G => G.globalAgent]), "optionalAccess", G => G.protocol]);
      }
    }
    if (Q) {
      return [Z, Q];
    } else {
      return [Z];
    }
  }
  function Fn0(A) {
    let B = A.protocol || "";
    let Q = A.hostname || A.host || "";
    let Z = !A.port || A.port === 80 || A.port === 443 || /^(.*):(\d+)$/.test(Q) ? "" : `:${A.port}`;
    return {
      protocol: B,
      hostname: Q,
      port: Z
    };
  }
  Vn0.cleanSpanDescription = KTQ;
  Vn0.extractRawUrl = FTQ;
  Vn0.extractUrl = Xn0;
  Vn0.normalizeRequestArgs = HTQ;
  Vn0.urlToOptions = zp1;
}