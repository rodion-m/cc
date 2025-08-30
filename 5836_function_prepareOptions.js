async prepareOptions(A) {
    let B = await this._authClientPromise;
    let Q = await B.getRequestHeaders();
    let Z = B.projectId ?? Q["x-goog-user-project"];
    if (!this.projectId && Z) {
      this.projectId = Z;
    }
    A.headers = as2([Q, A.headers]);
  }