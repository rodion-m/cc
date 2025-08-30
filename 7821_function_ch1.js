function ch1(A) {
  switch (A) {
    case "flagSettings":
      throw new Error(`Cannot get directory path for ${A} agents`);
    case "userSettings":
      return jS(iB(), KO.AGENTS_DIR);
    case "projectSettings":
      return jS(BA(), KO.FOLDER_NAME, KO.AGENTS_DIR);
    case "policySettings":
      return jS(zh(), KO.FOLDER_NAME, KO.AGENTS_DIR);
    case "localSettings":
      return jS(BA(), KO.FOLDER_NAME, KO.AGENTS_DIR);
  }
}