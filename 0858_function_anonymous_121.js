Eh0 => {
  Object.defineProperty(Eh0, "__esModule", {
    value: true
  });
  var A7Q = mq();
  var k21 = Y$();
  var B7Q = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
  function Q7Q(A) {
    return A === "http" || A === "https";
  }
  function Z7Q(A, B = false) {
    let {
      host: Q,
      path: Z,
      pass: G,
      port: Y,
      projectId: I,
      protocol: W,
      publicKey: J
    } = A;
    return `${W}://${J}${B && G ? `:${G}` : ""}@${Q}${Y ? `:${Y}` : ""}/${Z ? `${Z}/` : Z}${I}`;
  }
  function Ch0(A) {
    let B = B7Q.exec(A);
    if (!B) {
      k21.consoleSandbox(() => {
        console.error(`Invalid Sentry Dsn: ${A}`);
      });
      return;
    }
    let [Q, Z, G = "", Y, I = "", W] = B.slice(1);
    let J = "";
    let X = W;
    let F = X.split("/");
    if (F.length > 1) {
      J = F.slice(0, -1).join("/");
      X = F.pop();
    }
    if (X) {
      let V = X.match(/^\d+/);
      if (V) {
        X = V[0];
      }
    }
    return Uh0({
      host: Y,
      pass: G,
      path: J,
      projectId: X,
      port: I,
      protocol: Q,
      publicKey: Z
    });
  }
  function Uh0(A) {
    return {
      protocol: A.protocol,
      publicKey: A.publicKey || "",
      pass: A.pass || "",
      host: A.host,
      port: A.port || "",
      path: A.path || "",
      projectId: A.projectId
    };
  }
  function G7Q(A) {
    if (!A7Q.DEBUG_BUILD) {
      return true;
    }
    let {
      port: B,
      projectId: Q,
      protocol: Z
    } = A;
    if (["protocol", "publicKey", "host", "projectId"].find(I => {
      if (!A[I]) {
        k21.logger.error(`Invalid Sentry Dsn: ${I} missing`);
        return true;
      }
      return false;
    })) {
      return false;
    }
    if (!Q.match(/^\d+$/)) {
      k21.logger.error(`Invalid Sentry Dsn: Invalid projectId ${Q}`);
      return false;
    }
    if (!Q7Q(Z)) {
      k21.logger.error(`Invalid Sentry Dsn: Invalid protocol ${Z}`);
      return false;
    }
    if (B && isNaN(parseInt(B, 10))) {
      k21.logger.error(`Invalid Sentry Dsn: Invalid port ${B}`);
      return false;
    }
    return true;
  }
  function Y7Q(A) {
    let B = typeof A === "string" ? Ch0(A) : Uh0(A);
    if (!B || !G7Q(B)) {
      return;
    }
    return B;
  }
  Eh0.dsnFromString = Ch0;
  Eh0.dsnToString = Z7Q;
  Eh0.makeDsn = Y7Q;
}