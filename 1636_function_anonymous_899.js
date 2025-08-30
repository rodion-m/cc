kMA => {
  Object.defineProperty(kMA, "__esModule", {
    value: true
  });
  kMA.checkUrl = undefined;
  var mT9 = nB();
  var dT9 = "169.254.170.2";
  var cT9 = "169.254.170.23";
  var lT9 = "[fd00:ec2::23]";
  var pT9 = (A, B) => {
    if (A.protocol === "https:") {
      return;
    }
    if (A.hostname === dT9 || A.hostname === cT9 || A.hostname === lT9) {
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
    throw new mT9.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
      logger: B
    });
  };
  kMA.checkUrl = pT9;
}