function OA2(A) {
  let B = A.resetsAt;
  let Q = B ? DC(B) : undefined;
  let Z = A.overageResetsAt ? DC(A.overageResetsAt) : undefined;
  if (A.isUsingOverage) {
    if (A.overageStatus === "allowed_warning") {
      return {
        message: "Approaching spending cap",
        severity: "warning"
      };
    }
    if (A.overageStatus === "allowed") {
      return null;
    }
  }
  if (A.status === "rejected") {
    if (A.overageStatus === "rejected") {
      let G = "";
      if (B && A.overageResetsAt) {
        if (B < A.overageResetsAt) {
          G = ` ∙ resets ${Q}`;
        } else {
          G = ` ∙ resets ${Z}`;
        }
      } else if (Q) {
        G = ` resets ${Q}`;
      } else if (Z) {
        G = ` resets ${Z}`;
      }
      let Y = GI();
      return {
        message: Y === "team" || Y === "enterprise" ? "Limit reached – contact an admin to keep working" : `Spending cap reached${G}`,
        severity: "error"
      };
    }
    if (A.rateLimitType === "seven_day_opus") {
      if (t61()) {
        return null;
      }
      let G = GI();
      let Y = G === "team" || G === "enterprise";
      let I = B ? DC(B, true) : undefined;
      return {
        message: Y ? `Opus limit ${I ? `resets ${I}` : "reached"} ∙ contact an admin to keep working` : `Opus weekly limit reached${Q ? ` ∙ resets ${Q}` : ""}`,
        severity: "error"
      };
    }
    if (A.rateLimitType === "seven_day") {
      let G = GI();
      let Y = G === "team" || G === "enterprise";
      let I = B ? DC(B, true) : undefined;
      return {
        message: Y ? `Weekly limit ${I ? `resets ${I}` : "reached"} ∙ contact an admin to keep working` : `Weekly limit reached${Q ? ` ∙ resets ${Q}` : ""}`,
        severity: "error"
      };
    }
    if (A.rateLimitType === "five_hour") {
      let G = GI();
      let Y = G === "team" || G === "enterprise";
      let I = B ? DC(B, true) : undefined;
      return {
        message: Y ? `5-hour limit ${I ? `resets ${I}` : "reached"} ∙ contact an admin to keep working` : `5-hour limit reached${Q ? ` ∙ resets ${Q}` : ""}`,
        severity: "error",
        legacyFormat: B ? `${VX4}|${B}` : undefined
      };
    }
    return {
      message: `Usage limit reached${Q ? ` ∙ resets ${Q}` : ""}`,
      severity: "error"
    };
  }
  if (A.status === "allowed_warning") {
    if (A.rateLimitType === "seven_day_opus") {
      if (t61()) {
        return null;
      }
      return {
        message: "Approaching Opus weekly limit",
        severity: "warning"
      };
    }
    if (A.rateLimitType === "seven_day") {
      return {
        message: "Approaching weekly limit",
        severity: "warning"
      };
    }
    if (A.rateLimitType === "five_hour") {
      return {
        message: "Approaching 5-hour limit",
        severity: "warning"
      };
    }
    return {
      message: "Approaching usage limit",
      severity: "warning"
    };
  }
  return null;
}