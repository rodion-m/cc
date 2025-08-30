function mi(A) {
  let {
    servers: B
  } = sG("user");
  let {
    servers: Q
  } = sG("project");
  let {
    servers: Z
  } = sG("local");
  if (Z[A]) {
    return Z[A];
  }
  if (Q[A]) {
    return Q[A];
  }
  if (B[A]) {
    return B[A];
  }
  return null;
}