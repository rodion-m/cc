Zd0 => {
  Object.defineProperty(Zd0, "__esModule", {
    value: true
  });
  var Cl1 = EA();
  var pzQ = "7";
  function Qd0(A) {
    let B = A.protocol ? `${A.protocol}:` : "";
    let Q = A.port ? `:${A.port}` : "";
    return `${B}//${A.host}${Q}${A.path ? `/${A.path}` : ""}/api/`;
  }
  function izQ(A) {
    return `${Qd0(A)}${A.projectId}/envelope/`;
  }
  function nzQ(A, B) {
    return Cl1.urlEncode({
      sentry_key: A.publicKey,
      sentry_version: pzQ,
      ...(B && {
        sentry_client: `${B.name}/${B.version}`
      })
    });
  }
  function azQ(A, B = {}) {
    let Q = typeof B === "string" ? B : B.tunnel;
    let Z = typeof B === "string" || !B._metadata ? undefined : B._metadata.sdk;
    if (Q) {
      return Q;
    } else {
      return `${izQ(A)}?${nzQ(A, Z)}`;
    }
  }
  function szQ(A, B) {
    let Q = Cl1.makeDsn(A);
    if (!Q) {
      return "";
    }
    let Z = `${Qd0(Q)}embed/error-page/`;
    let G = `dsn=${Cl1.dsnToString(Q)}`;
    for (let Y in B) {
      if (Y === "dsn") {
        continue;
      }
      if (Y === "onClose") {
        continue;
      }
      if (Y === "user") {
        let I = B.user;
        if (!I) {
          continue;
        }
        if (I.name) {
          G += `&name=${encodeURIComponent(I.name)}`;
        }
        if (I.email) {
          G += `&email=${encodeURIComponent(I.email)}`;
        }
      } else {
        G += `&${encodeURIComponent(Y)}=${encodeURIComponent(B[Y])}`;
      }
    }
    return `${Z}?${G}`;
  }
  Zd0.getEnvelopeEndpointWithUrlEncodedAuth = azQ;
  Zd0.getReportDialogEndpoint = szQ;
}