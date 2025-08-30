() => Promise.resolve().then(() => Q1(CY0(), 1)).then(({
  fromNodeProviderChain: A
}) => A({
  clientConfig: {
    requestHandler: new sx2.FetchHttpHandler({
      requestInit: B => {
        return {
          ...B
        };
      }
    })
  }
})).catch(A => {
  throw new Error(`Failed to import '@aws-sdk/credential-providers'.You can provide a custom \`providerChainResolver\` in the client options if your runtime does not have access to '@aws-sdk/credential-providers': \`new AnthropicBedrock({ providerChainResolver })\` Original error: ${A.message}`);
})