async function (A) {
  let B = await qw({
    apiKey: A,
    maxRetries: 0,
    isNonInteractiveSession: true
  });
  let {
    response: Q
  } = await B.models.list({
    limit: 1
  }).withResponse();
  return Q.headers.get("anthropic-organization-id");
}