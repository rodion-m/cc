async (A, B) => {
  let Q = Q3.map({});
  let Z = A.body;
  let G = Q3.take(Z, {
    message: Q3.expectString,
    originalMessage: Q3.expectString,
    originalStatusCode: Q3.expectInt32
  });
  Object.assign(Q, G);
  let Y = new Zx.ModelStreamErrorException({
    $metadata: kS1(A),
    ...Q
  });
  return Q3.decorateServiceException(Y, A.body);
}