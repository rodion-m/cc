async function cVA(A) {
  let B = await GB.get(t6().ROLES_URL, {
    headers: {
      Authorization: `Bearer ${A}`
    }
  });
  if (B.status !== 200) {
    throw new Error(`Failed to fetch user roles: ${B.statusText}`);
  }
  let Q = B.data;
  let Z = V0();
  if (!Z.oauthAccount) {
    throw new Error("OAuth account information not found in config");
  }
  Z.oauthAccount.organizationRole = Q.organization_role;
  Z.oauthAccount.workspaceRole = Q.workspace_role;
  Z.oauthAccount.organizationName = Q.organization_name;
  PA(Z);
  J1("tengu_oauth_roles_stored", {
    org_role: Q.organization_role
  });
}