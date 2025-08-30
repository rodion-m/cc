iH2 => {
  Object.defineProperty(iH2, "__esModule", {
    value: true
  });
  iH2.checkUrl = undefined;
  var Eb4 = nB();
  var $b4 = "169.254.170.2";
  var wb4 = "169.254.170.23";
  var qb4 = "[fd00:ec2::23]";
  var Nb4 = (A, B) => {
    if (A.protocol === "https:") {
      return;
    }
    if (A.hostname === $b4 || A.hostname === wb4 || A.hostname === qb4) {
      return;
    }
    if (A.hostname.includes("[")) {
      if (A.hostname === "[::1]" || A.hostname === "[0000:0000:0000:0000:0000:0000:0000:0001]") {
        return;
      }
    } else {
      if (A.hostname === "localhost") {
        return;
      }
      let Q = A.hostname.split(".");
      let Z = G => {
        let Y = parseInt(G, 10);
        return Y >= 0 && Y <= 255;
      };
      if (Q[0] === "127" && Z(Q[1]) && Z(Q[2]) && Z(Q[3]) && Q.length === 4) {
        return;
      }
    }
    throw new Eb4.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
      logger: B
    });
  };
  iH2.checkUrl = Nb4;
}