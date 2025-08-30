async prepareRequest(A, {
    url: B,
    options: Q
  }) {
    if (this.skipAuth) {
      return;
    }
    let Z = this.awsRegion;
    if (!Z) {
      throw new Error("Expected `awsRegion` option to be passed to the client or the `AWS_REGION` environment variable to be present");
    }
    let G = await tx2(A, {
      url: B,
      regionName: Z,
      awsAccessKey: this.awsAccessKey,
      awsSecretKey: this.awsSecretKey,
      awsSessionToken: this.awsSessionToken,
      fetchOptions: this.fetchOptions,
      providerChainResolver: this.providerChainResolver
    });
    A.headers = RF0([G, A.headers]).values;
  }