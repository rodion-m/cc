Uz2 => {
  Object.defineProperty(Uz2, "__esModule", {
    value: true
  });
  Uz2.createGetRequest = Rf4;
  Uz2.getCredentials = Tf4;
  var MZ0 = nB();
  var Lf4 = bz();
  var Mf4 = k5();
  var Of4 = py();
  function Rf4(A) {
    return new Lf4.HttpRequest({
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
  async function Tf4(A, B) {
    let Z = await Of4.sdkStreamMixin(A.body).transformToString();
    if (A.statusCode === 200) {
      let G = JSON.parse(Z);
      if (typeof G.AccessKeyId !== "string" || typeof G.SecretAccessKey !== "string" || typeof G.Token !== "string" || typeof G.Expiration !== "string") {
        throw new MZ0.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
          logger: B
        });
      }
      return {
        accessKeyId: G.AccessKeyId,
        secretAccessKey: G.SecretAccessKey,
        sessionToken: G.Token,
        expiration: Mf4.parseRfc3339DateTime(G.Expiration)
      };
    }
    if (A.statusCode >= 400 && A.statusCode < 500) {
      let G = {};
      try {
        G = JSON.parse(Z);
      } catch (Y) {}
      throw Object.assign(new MZ0.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
        logger: B
      }), {
        Code: G.Code,
        Message: G.Message
      });
    }
    throw new MZ0.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
      logger: B
    });
  }
}