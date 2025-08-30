abort(Z) {
      if (this.signal.aborted) {
        return;
      }
      this.signal.reason = Z;
      this.signal.aborted = true;
      for (let G of this.signal._onabort) {
        G(Z);
      }
      this.signal.onabort?.(Z);
    }