function cU5() {
  if (dZ() !== "firstParty") {
    return null;
  }
  let B = [];
  let {
    source: Q
  } = tT();
  if (o2()) {
    B.push({
      label: `Login Method: ${cM1()} Account`,
      type: "info"
    });
  } else {
    B.push({
      label: `Auth Token: ${Q}`,
      type: "info"
    });
  }
  let {
    key: Z,
    source: G
  } = ZV(false);
  if (Z) {
    B.push({
      label: `API Key: ${G}`,
      type: "info"
    });
  }
  if (Q === "claude.ai" || G === "/login managed key") {
    let I = V0().oauthAccount?.organizationName;
    if (I) {
      B.push({
        label: `Organization: ${I}`,
        type: "info"
      });
    }
  }
  if (Q !== "claude.ai") {
    if (Xm()) {
      B.push({
        label: "Development Partner Program • sharing session with Anthropic",
        type: "info"
      });
    }
  }
  let Y = V0().oauthAccount?.emailAddress;
  if ((Q === "claude.ai" || G === "/login managed key") && Y) {
    B.push({
      label: `Email: ${Y}`,
      type: "info"
    });
  }
  return {
    title: "Account",
    command: Q === "claude.ai" || G === "/login managed key" ? "/login" : "",
    items: B
  };
}