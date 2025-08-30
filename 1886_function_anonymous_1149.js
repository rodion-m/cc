eQ2 => {
  Object.defineProperty(eQ2, "__esModule", {
    value: true
  });
  eQ2.createGetRequest = nH4;
  eQ2.getCredentials = aH4;
  var u60 = nB();
  var lH4 = BV();
  var pH4 = u4();
  var iH4 = py();
  function nH4(A) {
    return new lH4.HttpRequest({
      protocol: A.protocol,
      hostname: A.hostname,
      port: Number(A.port),
      path: A.pathname,
      query: Array.from(A.searchParams.entries()).reduce((B, [Q, Z]) => {
        B[Q] = Z;
        return B;
      }, {}),
      fragment: A.hash
    });
  }
  async function aH4(A, B) {
    let Z = await iH4.sdkStreamMixin(A.body).transformToString();
    if (A.statusCode === 200) {
      let G = JSON.parse(Z);
      if (typeof G.AccessKeyId !== "string" || typeof G.SecretAccessKey !== "string" || typeof G.Token !== "string" || typeof G.Expiration !== "string") {
        throw new u60.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
          logger: B
        });
      }
      return {
        accessKeyId: G.AccessKeyId,
        secretAccessKey: G.SecretAccessKey,
        sessionToken: G.Token,
        expiration: pH4.parseRfc3339DateTime(G.Expiration)
      };
    }
    if (A.statusCode >= 400 && A.statusCode < 500) {
      let G = {};
      try {
        G = JSON.parse(Z);
      } catch (Y) {}
      throw Object.assign(new u60.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
        logger: B
      }), {
        Code: G.Code,
        Message: G.Message
      });
    }
    throw new u60.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
      logger: B
    });
  }
}