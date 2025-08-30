CvA => {
  Object.defineProperty(CvA, "__esModule", {
    value: true
  });
  CvA.getCredentials = CvA.createGetRequest = undefined;
  var hA0 = nB();
  var gc9 = rxA();
  var uc9 = DvA();
  var mc9 = py();
  function dc9(A) {
    return new gc9.HttpRequest({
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
  CvA.createGetRequest = dc9;
  async function cc9(A, B) {
    let Z = await mc9.sdkStreamMixin(A.body).transformToString();
    if (A.statusCode === 200) {
      let G = JSON.parse(Z);
      if (typeof G.AccessKeyId !== "string" || typeof G.SecretAccessKey !== "string" || typeof G.Token !== "string" || typeof G.Expiration !== "string") {
        throw new hA0.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
          logger: B
        });
      }
      return {
        accessKeyId: G.AccessKeyId,
        secretAccessKey: G.SecretAccessKey,
        sessionToken: G.Token,
        expiration: uc9.parseRfc3339DateTime(G.Expiration)
      };
    }
    if (A.statusCode >= 400 && A.statusCode < 500) {
      let G = {};
      try {
        G = JSON.parse(Z);
      } catch (Y) {}
      throw Object.assign(new hA0.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
        logger: B
      }), {
        Code: G.Code,
        Message: G.Message
      });
    }
    throw new hA0.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
      logger: B
    });
  }
  CvA.getCredentials = cc9;
}