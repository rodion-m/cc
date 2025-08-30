function oX5(A) {
  if (A.getToolPermissionContext().mode !== "plan") {
    return [];
  }
  return [{
    type: "plan_mode"
  }];
}