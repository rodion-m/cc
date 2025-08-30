async (A, B) => {
  d56(A.method, "Expected request method property to be set");
  let Q = await (B.providerChainResolver ? B.providerChainResolver() : c56());
  let Z = await l56(() => {
    if (B.awsAccessKey) {
      process.env.AWS_ACCESS_KEY_ID = B.awsAccessKey;
    }
    if (B.awsSecretKey) {
      process.env.AWS_SECRET_ACCESS_KEY = B.awsSecretKey;
    }
    if (B.awsSessionToken) {
      process.env.AWS_SESSION_TOKEN = B.awsSessionToken;
    }
  }, () => Q());
  let G = new ox2.SignatureV4({
    service: "bedrock",
    region: B.regionName,
    credentials: Z,
    sha256: ax2.Sha256
  });
  let Y = new URL(B.url);
  let I = !A.headers ? {} : Symbol.iterator in A.headers ? Object.fromEntries(Array.from(A.headers).map(X => [...X])) : {
    ...A.headers
  };
  delete I.connection;
  I.host = Y.hostname;
  let W = new rx2.HttpRequest({
    method: A.method.toUpperCase(),
    protocol: Y.protocol,
    path: Y.pathname,
    headers: I,
    body: A.body
  });
  return (await G.sign(W)).headers;
}