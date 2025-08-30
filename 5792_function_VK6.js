async (A, B) => {
  let Q = Q3.map({});
  let Z = A.body;
  let G = Q3.take(Z, {
    message: Q3.expectString
  });
  Object.assign(Q, G);
  let Y = new Zx.InternalServerException({
    $metadata: kS1(A),
    ...Q
  });
  return Q3.decorateServiceException(Y, A.body);
}