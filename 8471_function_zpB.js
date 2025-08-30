async function zpB() {
  let A = ZZ()?.accessToken;
  if (A === undefined) {
    throw new Error("No access token found. Please authenticate first.");
  }
  let B = await ID1();
  let Q = `${t6().BASE_API_URL}/api/oauth/organizations/${B}/code/sessions`;
  x1(`Fetching code sessions from: ${Q}`);
  try {
    let Z = await GB.get(Q, {
      headers: LP0(A)
    });
    if (Z.status !== 200) {
      throw new Error(`Failed to fetch code sessions: ${Z.statusText}`);
    }
    let G = rP5.safeParse(Z.data);
    if (!G.success) {
      throw new Error(`Invalid response structure from code sessions API: ${G.error.message}`);
    }
    return G.data;
  } catch (Z) {
    let G = Z instanceof Error ? Z : new Error(String(Z));
    w1(G);
    zA(`Error message: ${G.message}`);
    throw Z;
  }
}