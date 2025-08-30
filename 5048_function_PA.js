function PA(A) {
  try {
    PN2(NJ(), nK, B => ({
      ...A,
      projects: B.projects
    }));
    eT.config = null;
    eT.mtime = 0;
  } catch (B) {
    zA(`Failed to save config with lock: ${B}`);
    TN2(NJ(), {
      ...A,
      projects: D_(NJ(), nK).projects
    }, nK);
    eT.config = null;
    eT.mtime = 0;
  }
}