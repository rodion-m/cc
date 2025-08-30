class oa2 {
    constructor(A, B) {
      this.getCredentials = A;
      this.region = B;
      this.crypto = ra2.createCrypto();
    }
    async getRequestOptions(A) {
      if (!A.url) {
        throw new Error("\"url\" is required in \"amzOptions\"");
      }
      let B = typeof A.data === "object" ? JSON.stringify(A.data) : A.data;
      let Q = A.url;
      let Z = A.method || "GET";
      let G = A.body || B;
      let Y = A.headers;
      let I = await this.getCredentials();
      let W = new URL(Q);
      let J = await Qw6({
        crypto: this.crypto,
        host: W.host,
        canonicalUri: W.pathname,
        canonicalQuerystring: W.search.substr(1),
        method: Z,
        region: this.region,
        securityCredentials: I,
        requestPayload: G,
        additionalAmzHeaders: Y
      });
      let X = Object.assign(J.amzDate ? {
        "x-amz-date": J.amzDate
      } : {}, {
        Authorization: J.authorizationHeader,
        host: W.host
      }, Y || {});
      if (I.token) {
        Object.assign(X, {
          "x-amz-security-token": I.token
        });
      }
      let F = {
        url: Q,
        method: Z,
        headers: X
      };
      if (typeof G !== "undefined") {
        F.body = G;
      }
      return F;
    }
  }