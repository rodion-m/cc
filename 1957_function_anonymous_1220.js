bI2 => {
  Object.defineProperty(bI2, "__esModule", {
    value: true
  });
  bI2.createGetRequest = wT4;
  bI2.getCredentials = qT4;
  var g70 = nB();
  var UT4 = pK();
  var ET4 = K6();
  var $T4 = py();
  function wT4(A) {
    return new UT4.HttpRequest({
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
  async function qT4(A, B) {
    let Z = await $T4.sdkStreamMixin(A.body).transformToString();
    if (A.statusCode === 200) {
      let G = JSON.parse(Z);
      if (typeof G.AccessKeyId !== "string" || typeof G.SecretAccessKey !== "string" || typeof G.Token !== "string" || typeof G.Expiration !== "string") {
        throw new g70.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
          logger: B
        });
      }
      return {
        accessKeyId: G.AccessKeyId,
        secretAccessKey: G.SecretAccessKey,
        sessionToken: G.Token,
        expiration: ET4.parseRfc3339DateTime(G.Expiration)
      };
    }
    if (A.statusCode >= 400 && A.statusCode < 500) {
      let G = {};
      try {
        G = JSON.parse(Z);
      } catch (Y) {}
      throw Object.assign(new g70.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
        logger: B
      }), {
        Code: G.Code,
        Message: G.Message
      });
    }
    throw new g70.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
      logger: B
    });
  }
}