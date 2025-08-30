async function pn4() {
  let A = g2()?.awsCredentialExport;
  if (!A) {
    return null;
  }
  try {
    x1("Fetching AWS caller identity for credential export command");
    await UY0();
    x1("Fetched AWS caller identity, skipping AWS credential export command");
    return null;
  } catch {
    try {
      x1("Running AWS credential export command");
      let B = a7(A)?.toString().trim();
      if (!B) {
        throw new Error("awsCredentialExport did not return a valid value");
      }
      let Q = JSON.parse(B);
      if (!VN2(Q)) {
        throw new Error("awsCredentialExport did not return valid AWS STS output structure");
      }
      x1("AWS credentials retrieved from awsCredentialExport");
      return {
        accessKeyId: Q.Credentials.AccessKeyId,
        secretAccessKey: Q.Credentials.SecretAccessKey,
        sessionToken: Q.Credentials.SessionToken
      };
    } catch (B) {
      let Q = o1.red("Error getting AWS credentials from awsCredentialExport (in settings or ~/.claude.json):");
      if (B instanceof Error && "stderr" in B) {
        console.error(Q, String(B.stderr));
      } else if (B instanceof Error) {
        console.error(Q, B.message);
      } else {
        console.error(Q, B);
      }
      return null;
    }
  }
}