function NuB(A) {
  switch (A) {
    case "projectSettings":
      return jS(".", KO.FOLDER_NAME, KO.AGENTS_DIR);
    default:
      return ch1(A);
  }
}