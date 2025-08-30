async function xXA({
  rule: A,
  initialContext: B,
  setToolPermissionContext: Q
}) {
  if (A.source === "policySettings") {
    throw new Error("Cannot delete permission rules from managed settings");
  }
  let Z = iF(B, {
    type: "removeRules",
    rules: [A.ruleValue],
    behavior: A.ruleBehavior,
    destination: A.source
  });
  switch (A.source) {
    case "localSettings":
    case "userSettings":
    case "projectSettings":
      {
        RXA(A);
        break;
      }
    case "cliArg":
    case "command":
    case "flagSettings":
      break;
    case "session":
      break;
  }
  Q(Z);
}