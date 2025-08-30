async function GS5(A) {
  x1(`teleportToRemote: Creating remote session with description: ${A.slice(0, 100)}...`);
  try {
    await Jo();
    let B = ZZ()?.accessToken;
    if (!B) {
      zA("No access token found for remote session creation");
      return null;
    }
    let Q = await ID1();
    if (!Q) {
      zA("Unable to get organization UUID for remote session creation");
      return null;
    }
    let Z = await jW1();
    let G = null;
    if (Z) {
      x1(`Detected repository: ${Z}`);
      let [K, H] = Z.split("/");
      if (K && H) {
        let z = await dXA();
        G = {
          name: H,
          owner: {
            login: K
          },
          default_branch: z
        };
        x1(`Repository data prepared: ${JSON.stringify(G)}`);
      } else {
        zA(`Invalid repository format: ${Z} - expected 'owner/name'`);
      }
    } else {
      x1("No repository detected, creating session without repo context");
    }
    x1("Generating title for session...");
    let Y = await tP5(A);
    x1(`Generated title: ${Y}`);
    let I = `${t6().BASE_API_URL}/api/oauth/organizations/${Q}/code/sessions`;
    let W = LP0(B);
    let J = {
      description: A,
      title: Y,
      repo: G
    };
    x1(`Making API request to: ${I}`);
    x1(`Request body: ${JSON.stringify(J)}`);
    let X = await GB.post(I, J, {
      headers: W
    });
    if (X.status !== 200 && X.status !== 201) {
      zA(`API request failed with status ${X.status}: ${X.statusText}

Response data: ${JSON.stringify(X.data, null, 2)}`);
      return null;
    }
    let F = hg1.safeParse(X.data);
    if (F.success) {
      let K = F.data;
      x1(`Successfully created remote session: ${K.id}`);
      return {
        id: K.id,
        title: K.title
      };
    }
    let V = X.data;
    if (typeof V === "object" && V !== null) {
      let {
        id: K,
        title: H
      } = V;
      if (typeof K === "string") {
        return {
          id: K,
          title: typeof H === "string" ? H : Y
        };
      }
    }
    zA(`Cannot determine session ID from API response: ${JSON.stringify(X.data)}`);
    return null;
  } catch (B) {
    let Q = B instanceof Error ? B : new Error(String(B));
    w1(Q);
    if (Q instanceof GB.AxiosError) {
      zA(`Error data: ${JSON.stringify(Q.response?.data, null, 2)}`);
    }
    zA(`Error creating remote session: ${Q.message}`);
    return null;
  }
}