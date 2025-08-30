async function qw({
  apiKey: A,
  maxRetries: B = 0,
  model: Q,
  isNonInteractiveSession: Z,
  isSmallFastModel: G = false
}) {
  let Y = {
    "x-app": "cli",
    "User-Agent": FL(),
    ...Oq6()
  };
  await Jo();
  if (!o2()) {
    Mq6(Y);
  }
  let I = false;
  let W = {
    defaultHeaders: Y,
    maxRetries: B,
    timeout: parseInt(process.env.API_TIMEOUT_MS || String(600000), 10),
    dangerouslyAllowBrowser: true,
    fetchOptions: JA2(),
    ...(I && {
      fetch: Lq6()
    })
  };
  if (process.env.CLAUDE_CODE_USE_BEDROCK) {
    let X = G && process.env.ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION ? process.env.ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION : pp();
    let F = {
      ...W,
      awsRegion: X,
      ...(process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH && {
        skipAuth: true
      })
    };
    if (process.env.AWS_BEARER_TOKEN_BEDROCK) {
      F.skipAuth = true;
      F.defaultHeaders = {
        ...F.defaultHeaders,
        Authorization: `Bearer ${process.env.AWS_BEARER_TOKEN_BEDROCK}`
      };
    } else {
      let V = await i61();
      if (V) {
        F.awsAccessKey = V.accessKeyId;
        F.awsSecretKey = V.secretAccessKey;
        F.awsSessionToken = V.sessionToken;
      }
    }
    return new fS1(F);
  }
  if (process.env.CLAUDE_CODE_USE_VERTEX) {
    let X = process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || process.env.gcloud_project || process.env.google_cloud_project;
    let F = process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.google_application_credentials;
    let V = process.env.CLAUDE_CODE_SKIP_VERTEX_AUTH ? {
      getClient: () => ({
        getRequestHeaders: () => ({})
      })
    } : new rs2.GoogleAuth({
      scopes: ["https://www.googleapis.com/auth/cloud-platform"],
      ...(X || F ? {} : {
        projectId: process.env.ANTHROPIC_VERTEX_PROJECT_ID
      })
    });
    let K = {
      ...W,
      region: M6A(Q),
      googleAuth: V
    };
    return new Pj1(K);
  }
  let J = {
    apiKey: o2() ? null : A || vI(Z),
    authToken: o2() ? ZZ()?.accessToken : undefined,
    ...{},
    ...W
  };
  return new CP(J);
}