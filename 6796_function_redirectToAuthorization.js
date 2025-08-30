async redirectToAuthorization(A) {
    this._authorizationUrl = A.toString();
    if (!this.handleRedirection) {
      $2(this.serverName, "Redirection handling is disabled, skipping redirect");
      return;
    }
    let B = A.toString();
    if (!B.startsWith("http://") && !B.startsWith("https://")) {
      throw new Error("Invalid authorization URL: must use http:// or https:// scheme");
    }
    $2(this.serverName, "Redirecting to authorization URL");
    $2(this.serverName, `Authorization URL: ${B}`);
    $2(this.serverName, `Opening authorization URL: ${B}`);
    if (!(await pU(B))) {
      process.stdout.write(`
Couldn't open browser automatically. Please manually open the URL above in your browser.
`);
    }
  }