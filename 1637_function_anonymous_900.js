vMA => {
  Object.defineProperty(vMA, "__esModule", {
    value: true
  });
  vMA.createGetRequest = sT9;
  vMA.getCredentials = rT9;
  var V10 = nB();
  var iT9 = jK();
  var nT9 = V6();
  var aT9 = py();
  function sT9(A) {
    return new iT9.HttpRequest({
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
  async function rT9(A, B) {
    let Z = await aT9.sdkStreamMixin(A.body).transformToString();
    if (A.statusCode === 200) {
      let G = JSON.parse(Z);
      if (typeof G.AccessKeyId !== "string" || typeof G.SecretAccessKey !== "string" || typeof G.Token !== "string" || typeof G.Expiration !== "string") {
        throw new V10.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
          logger: B
        });
      }
      return {
        accessKeyId: G.AccessKeyId,
        secretAccessKey: G.SecretAccessKey,
        sessionToken: G.Token,
        expiration: nT9.parseRfc3339DateTime(G.Expiration)
      };
    }
    if (A.statusCode >= 400 && A.statusCode < 500) {
      let G = {};
      try {
        G = JSON.parse(Z);
      } catch (Y) {}
      throw Object.assign(new V10.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
        logger: B
      }), {
        Code: G.Code,
        Message: G.Message
      });
    }
    throw new V10.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
      logger: B
    });
  }
}