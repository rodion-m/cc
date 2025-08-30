_I2 => {
  Object.defineProperty(_I2, "__esModule", {
    value: true
  });
  _I2.checkUrl = undefined;
  var KT4 = nB();
  var HT4 = "169.254.170.2";
  var zT4 = "169.254.170.23";
  var DT4 = "[fd00:ec2::23]";
  var CT4 = (A, B) => {
    if (A.protocol === "https:") {
      return;
    }
    if (A.hostname === HT4 || A.hostname === zT4 || A.hostname === DT4) {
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
    throw new KT4.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
      logger: B
    });
  };
  _I2.checkUrl = CT4;
}