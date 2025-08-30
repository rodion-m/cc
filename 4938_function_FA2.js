function FA2() {
  let A = p61();
  if (!A) {
    return {};
  }
  let B = new Hq1.HttpsProxyAgent(A);
  let Q = new IA2.NodeHttpHandler({
    httpAgent: B,
    httpsAgent: B
  });
  return {
    requestHandler: Q,
    credentials: YA2.defaultProvider({
      clientConfig: {
        requestHandler: Q
      }
    })
  };
}