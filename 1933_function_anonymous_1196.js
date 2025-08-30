wZ2 => {
  Object.defineProperty(wZ2, "__esModule", {
    value: true
  });
  wZ2.propertyProviderChain = wZ2.createCredentialChain = undefined;
  var cN4 = nB();
  var lN4 = (...A) => {
    let B = -1;
    let Z = Object.assign(async G => {
      let Y = await wZ2.propertyProviderChain(...A)(G);
      if (!Y.expiration && B !== -1) {
        Y.expiration = new Date(Date.now() + B);
      }
      return Y;
    }, {
      expireAfter(G) {
        if (G < 300000) {
          throw new Error("@aws-sdk/credential-providers - createCredentialChain(...).expireAfter(ms) may not be called with a duration lower than five minutes.");
        }
        B = G;
        return Z;
      }
    });
    return Z;
  };
  wZ2.createCredentialChain = lN4;
  var pN4 = (...A) => async B => {
    if (A.length === 0) {
      throw new cN4.ProviderError("No providers in chain");
    }
    let Q;
    for (let Z of A) {
      try {
        return await Z(B);
      } catch (G) {
        Q = G;
        if (G?.tryNextLink) {
          continue;
        }
        throw G;
      }
    }
    throw Q;
  };
  wZ2.propertyProviderChain = pN4;
}