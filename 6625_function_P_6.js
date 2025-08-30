async function P_6(A, B, Q) {
  let Z = u2B(A);
  if (B.validateResourceURL) {
    return await B.validateResourceURL(Z, Q?.resource);
  }
  if (!Q) {
    return;
  }
  if (!m2B({
    requestedResource: Z,
    configuredResource: Q.resource
  })) {
    throw new Error(`Protected resource ${Q.resource} does not match expected ${Z} (or origin)`);
  }
  return new URL(Q.resource);
}