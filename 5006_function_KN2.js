async function KN2() {
  try {
    x1("Clearing AWS credential provider cache");
    await XN2.fromIni({
      ignoreCache: true
    })();
    x1("AWS credential provider cache refreshed");
  } catch (A) {
    x1("Failed to clear AWS credential cache (this is expected if no credentials are configured)");
  }
}