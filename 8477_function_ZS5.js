async function ZS5(A, B, Q, Z) {
  let G = await jW1();
  if (!G) {
    let I = `${t6().BASE_API_URL}/api/oauth/organizations/${B}/code/sessions/${A}`;
    x1(`Not in git repo, fetching session metadata to provide guidance: ${I}`);
    try {
      let W = await GB.get(I, {
        headers: Q,
        timeout: 15000
      });
      if (W.status === 200) {
        let J = hg1.safeParse(W.data);
        if (J.success) {
          let X = J.data;
          if (X.repo) {
            let F = `${X.repo.owner.login}/${X.repo.name}`;
            let V = new nY(`You must run claude --teleport from a checkout of ${F}.`, o1.red(`Error: You must run claude --teleport from a checkout of ${o1.bold(F)}.
`));
            if (Z) {
              await Z(V);
              throw V;
            }
            await t9(1);
            throw V;
          } else {
            x1("Session has no repo requirement and not in git directory, proceeding");
          }
        }
      }
    } catch (W) {
      if (GB.isAxiosError(W)) {
        x1(`Failed to fetch session metadata - Status: ${W.response?.status}, Message: ${W.message}`);
      }
      let J = new nY("You must run claude --teleport from a checkout of the git repo the session was created in.", o1.red(`Error: You must run claude --teleport from a checkout of the git repo the session was created in.
`));
      if (Z) {
        await Z(J);
        throw J;
      }
      await t9(1);
      throw J;
    }
    return;
  }
  let Y = `${t6().BASE_API_URL}/api/oauth/organizations/${B}/code/sessions/${A}`;
  x1(`Fetching session metadata from: ${Y}`);
  try {
    let I = await GB.get(Y, {
      headers: Q,
      timeout: 15000
    });
    if (I.status === 200) {
      let W = hg1.safeParse(I.data);
      if (W.success) {
        let J = W.data;
        if (J.repo) {
          let X = `${J.repo.owner.login}/${J.repo.name}`;
          x1(`Session is for repository: ${X}, current repo: ${G}`);
          if (G !== X) {
            let F = new nY(`You must run claude --teleport from a checkout of ${X}.`, o1.red(`Error: You must run claude --teleport from a checkout of ${o1.bold(X)}.
`));
            if (Z) {
              await Z(F);
              throw F;
            }
            await t9(1);
            throw F;
          }
          x1("Repository matches, proceeding with teleport");
        } else {
          x1("Session has no associated repository, proceeding without validation");
        }
      } else {
        x1(`Could not validate session structure: ${W.error.message}`);
      }
    }
  } catch (I) {
    if (GB.isAxiosError(I)) {
      x1(`Failed to fetch session metadata - Status: ${I.response?.status}, Message: ${I.message}`);
      if (I.response?.data) {
        x1(`Error response data: ${JSON.stringify(I.response.data)}`);
      }
    } else {
      x1(`Could not fetch session metadata: ${I}`);
    }
  }
}