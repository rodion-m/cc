handleSuccessRedirect(A) {
    if (!this.pendingResponse) {
      return;
    }
    let B = xR(A) ? t6().CLAUDEAI_SUCCESS_URL : t6().CONSOLE_SUCCESS_URL;
    this.pendingResponse.writeHead(302, {
      Location: B
    });
    this.pendingResponse.end();
    this.pendingResponse = null;
    J1("tengu_oauth_automatic_redirect", {});
  }