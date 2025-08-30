pt => {
  var PP = pt && pt.__classPrivateFieldGet || function (A, B, Q, Z) {
    if (Q === "a" && !Z) {
      throw new TypeError("Private accessor was defined without a getter");
    }
    if (typeof B === "function" ? A !== B || !Z : !B.has(A)) {
      throw new TypeError("Cannot read private member from an object whose class did not declare it");
    }
    if (Q === "m") {
      return Z;
    } else if (Q === "a") {
      return Z.call(A);
    } else if (Z) {
      return Z.value;
    } else {
      return B.get(A);
    }
  };
  var ww;
  var VK0;
  var As2;
  var Bs2;
  var qj1;
  var KK0;
  Object.defineProperty(pt, "__esModule", {
    value: true
  });
  pt.DefaultAwsSecurityCredentialsSupplier = undefined;
  class Qs2 {
    constructor(A) {
      ww.add(this);
      this.regionUrl = A.regionUrl;
      this.securityCredentialsUrl = A.securityCredentialsUrl;
      this.imdsV2SessionTokenUrl = A.imdsV2SessionTokenUrl;
      this.additionalGaxiosOptions = A.additionalGaxiosOptions;
    }
    async getAwsRegion(A) {
      if (PP(this, ww, "a", qj1)) {
        return PP(this, ww, "a", qj1);
      }
      let B = {};
      if (!PP(this, ww, "a", qj1) && this.imdsV2SessionTokenUrl) {
        B["x-aws-ec2-metadata-token"] = await PP(this, ww, "m", VK0).call(this, A.transporter);
      }
      if (!this.regionUrl) {
        throw new Error("Unable to determine AWS region due to missing \"options.credential_source.region_url\"");
      }
      let Q = {
        ...this.additionalGaxiosOptions,
        url: this.regionUrl,
        method: "GET",
        responseType: "text",
        headers: B
      };
      let Z = await A.transporter.request(Q);
      return Z.data.substr(0, Z.data.length - 1);
    }
    async getAwsSecurityCredentials(A) {
      if (PP(this, ww, "a", KK0)) {
        return PP(this, ww, "a", KK0);
      }
      let B = {};
      if (this.imdsV2SessionTokenUrl) {
        B["x-aws-ec2-metadata-token"] = await PP(this, ww, "m", VK0).call(this, A.transporter);
      }
      let Q = await PP(this, ww, "m", As2).call(this, B, A.transporter);
      let Z = await PP(this, ww, "m", Bs2).call(this, Q, B, A.transporter);
      return {
        accessKeyId: Z.AccessKeyId,
        secretAccessKey: Z.SecretAccessKey,
        token: Z.Token
      };
    }
  }
  pt.DefaultAwsSecurityCredentialsSupplier = Qs2;
  ww = new WeakSet();
  VK0 = async function A(B) {
    let Q = {
      ...this.additionalGaxiosOptions,
      url: this.imdsV2SessionTokenUrl,
      method: "PUT",
      responseType: "text",
      headers: {
        "x-aws-ec2-metadata-token-ttl-seconds": "300"
      }
    };
    return (await B.request(Q)).data;
  };
  As2 = async function A(B, Q) {
    if (!this.securityCredentialsUrl) {
      throw new Error("Unable to determine AWS role name due to missing \"options.credential_source.url\"");
    }
    let Z = {
      ...this.additionalGaxiosOptions,
      url: this.securityCredentialsUrl,
      method: "GET",
      responseType: "text",
      headers: B
    };
    return (await Q.request(Z)).data;
  };
  Bs2 = async function A(B, Q, Z) {
    return (await Z.request({
      ...this.additionalGaxiosOptions,
      url: `${this.securityCredentialsUrl}/${B}`,
      responseType: "json",
      headers: Q
    })).data;
  };
  qj1 = function A() {
    return process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || null;
  };
  KK0 = function A() {
    if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
      return {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        token: process.env.AWS_SESSION_TOKEN
      };
    }
    return null;
  };
}