async function wP0(A, B) {
  x1(`Resuming code session ID: ${A}`);
  try {
    let Q = process.env.TELEPORT_RESUME_URL;
    if (Q) {
      x1("Using TELEPORT_RESUME_URL from environment");
      return await NP0(Q, undefined, B);
    }
    let Z = ZZ()?.accessToken;
    if (!Z) {
      J1("tengu_teleport_resume_error", {
        error_type: "no_access_token"
      });
      throw new Error("No access token found. Please authenticate first.");
    }
    let G = await ID1();
    if (!G) {
      J1("tengu_teleport_resume_error", {
        error_type: "no_org_uuid"
      });
      throw new Error("Unable to get organization UUID for constructing session URL");
    }
    let Y = LP0(Z);
    await ZS5(A, G, Y, B);
    let I = `${t6().BASE_API_URL}/api/oauth/organizations/${G}/code/sessions/${A}/resume`;
    return await NP0(I, Y, B);
  } catch (Q) {
    let Z = Q instanceof Error ? Q : new Error(String(Q));
    w1(Z);
    zA(`Error during code session resume: ${Z.message}`);
    J1("tengu_teleport_resume_error", {
      error_type: "resume_session_id_catch"
    });
    let G = new nY(Z.message, o1.red(`Error: ${Z.message}
`));
    if (B) {
      await B(G);
      throw G;
    }
    await t9(1);
    throw Q;
  }
}