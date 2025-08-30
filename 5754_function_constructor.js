constructor({
    baseURL: A = r71("ANTHROPIC_BASE_URL"),
    apiKey: B = r71("ANTHROPIC_API_KEY") ?? null,
    authToken: Q = r71("ANTHROPIC_AUTH_TOKEN") ?? null,
    ...Z
  } = {}) {
    zJ0.add(this);
    vT1.set(this, undefined);
    let G = {
      apiKey: B,
      authToken: Q,
      ...Z,
      baseURL: A || "https://api.anthropic.com"
    };
    if (!G.dangerouslyAllowBrowser && Hy2()) {
      throw new LQ(`It looks like you're running in a browser-like environment.

This is disabled by default, as it risks exposing your secret API credentials to attackers.
If you understand the risks and have appropriate mitigations in place,
you can set the \`dangerouslyAllowBrowser\` option to \`true\`, e.g.,

new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
`);
    }
    this.baseURL = G.baseURL;
    this.timeout = G.timeout ?? DJ0.DEFAULT_TIMEOUT;
    this.logger = G.logger ?? console;
    let Y = "warn";
    this.logLevel = Y;
    this.logLevel = tW0(G.logLevel, "ClientOptions.logLevel", this) ?? tW0(r71("ANTHROPIC_LOG"), "process.env['ANTHROPIC_LOG']", this) ?? Y;
    this.fetchOptions = G.fetchOptions;
    this.maxRetries = G.maxRetries ?? 2;
    this.fetch = G.fetch ?? Dy2();
    eQ(this, vT1, Uy2, "f");
    this._options = G;
    this.apiKey = B;
    this.authToken = Q;
  }