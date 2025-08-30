ta2 => {
  Object.defineProperty(ta2, "__esModule", {
    value: true
  });
  ta2.AwsRequestSigner = undefined;
  var ra2 = vt();
  var sa2 = "AWS4-HMAC-SHA256";
  var Aw6 = "aws4_request";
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
  ta2.AwsRequestSigner = oa2;
  async function v31(A, B, Q) {
    return await A.signWithHmacSha256(B, Q);
  }
  async function Bw6(A, B, Q, Z, G) {
    let Y = await v31(A, `AWS4${B}`, Q);
    let I = await v31(A, Y, Z);
    let W = await v31(A, I, G);
    return await v31(A, W, "aws4_request");
  }
  async function Qw6(A) {
    let B = A.additionalAmzHeaders || {};
    let Q = A.requestPayload || "";
    let Z = A.host.split(".")[0];
    let G = new Date();
    let Y = G.toISOString().replace(/[-:]/g, "").replace(/\.[0-9]+/, "");
    let I = G.toISOString().replace(/[-]/g, "").replace(/T.*/, "");
    let W = {};
    Object.keys(B).forEach(N => {
      W[N.toLowerCase()] = B[N];
    });
    if (A.securityCredentials.token) {
      W["x-amz-security-token"] = A.securityCredentials.token;
    }
    let J = Object.assign({
      host: A.host
    }, W.date ? {} : {
      "x-amz-date": Y
    }, W);
    let X = "";
    let F = Object.keys(J).sort();
    F.forEach(N => {
      X += `${N}:${J[N]}
`;
    });
    let V = F.join(";");
    let K = await A.crypto.sha256DigestHex(Q);
    let H = `${A.method}
${A.canonicalUri}
${A.canonicalQuerystring}
${X}
${V}
${K}`;
    let z = `${I}/${A.region}/${Z}/${Aw6}`;
    let D = `${sa2}
${Y}
${z}
${await A.crypto.sha256DigestHex(H)}`;
    let C = await Bw6(A.crypto, A.securityCredentials.secretAccessKey, I, A.region, Z);
    let w = await v31(A.crypto, C, D);
    let L = `${sa2} Credential=${A.securityCredentials.accessKeyId}/${z}, SignedHeaders=${V}, Signature=${ra2.fromArrayBufferToHex(w)}`;
    return {
      amzDate: W.date ? undefined : Y,
      authorizationHeader: L,
      canonicalQuerystring: A.canonicalQuerystring
    };
  }
}