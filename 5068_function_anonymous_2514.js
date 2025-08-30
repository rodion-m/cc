A => {
  let B = Ko();
  let Q = V0();
  let Z = "";
  let G = 0;
  let Y = undefined;
  if (A) {
    Z = GI() ?? "";
    if (Z !== "" && Q.claudeCodeFirstTokenDate) {
      let I = new Date(Q.claudeCodeFirstTokenDate).getTime();
      if (!isNaN(I)) {
        G = I;
      }
    }
    Y = Q.hasOpusPlanDefault;
  }
  return {
    customIDs: {
      sessionId: i2(),
      organizationUUID: Q.oauthAccount?.organizationUuid,
      organizationID: Q.oauthAccount?.organizationUuid
    },
    userID: B,
    appVersion: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION,
    email: Qa4(),
    custom: {
      userType: "external",
      organizationUuid: Q.oauthAccount?.organizationUuid,
      accountUuid: Q.oauthAccount?.accountUuid,
      subscriptionType: Z,
      firstTokenTime: G,
      hasOpusPlanDefault: Y,
      ...(process.env.GITHUB_ACTIONS === "true" && {
        githubActor: process.env.GITHUB_ACTOR,
        githubActorId: process.env.GITHUB_ACTOR_ID,
        githubRepository: process.env.GITHUB_REPOSITORY,
        githubRepositoryId: process.env.GITHUB_REPOSITORY_ID,
        githubRepositoryOwner: process.env.GITHUB_REPOSITORY_OWNER,
        githubRepositoryOwnerId: process.env.GITHUB_REPOSITORY_OWNER_ID
      })
    }
  };
}