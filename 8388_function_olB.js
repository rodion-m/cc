function olB() {
  let A = V0();
  if (!A.apiKeyHelper) {
    return;
  }
  try {
    y4("userSettings", {
      apiKeyHelper: A.apiKeyHelper
    });
    PA({
      ...V0(),
      apiKeyHelper: undefined
    });
    J1("tengu_migrate_apikeyhelper_success", {});
  } catch {
    J1("tengu_migrate_apikeyhelper_error", {});
  }
}