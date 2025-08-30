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