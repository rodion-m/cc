constructor({
    awsRegion: A = OF0("AWS_REGION") ?? "us-east-1",
    baseURL: B = OF0("ANTHROPIC_BEDROCK_BASE_URL") ?? `https://bedrock-runtime.${A}.amazonaws.com`,
    awsSecretKey: Q = null,
    awsAccessKey: Z = null,
    awsSessionToken: G = null,
    providerChainResolver: Y = null,
    ...I
  } = {}) {
    super({
      baseURL: B,
      ...I
    });
    this.skipAuth = false;
    this.messages = SK6(this);
    this.completions = new n_(this);
    this.beta = jK6(this);
    this.awsSecretKey = Q;
    this.awsAccessKey = Z;
    this.awsRegion = A;
    this.awsSessionToken = G;
    this.skipAuth = I.skipAuth ?? false;
    this.providerChainResolver = Y;
  }