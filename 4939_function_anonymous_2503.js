async function () {
  let A = pp();
  let B = await i61();
  let Q = {
    region: A,
    ...FA2()
  };
  if (B) {
    Q.credentials = {
      accessKeyId: B.accessKeyId,
      secretAccessKey: B.secretAccessKey,
      sessionToken: B.sessionToken
    };
  }
  let Z = new zq1.BedrockClient(Q);
  let G = new zq1.ListInferenceProfilesCommand();
  try {
    return ((await Z.send(G)).inferenceProfileSummaries || []).filter(X => X.inferenceProfileId?.includes("anthropic")).map(X => X.inferenceProfileId).filter(Boolean);
  } catch (Y) {
    w1(Y);
    throw Y;
  }
}