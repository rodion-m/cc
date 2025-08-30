async _read(A) {
    if (this.reading) {
      return;
    }
    this.reading = true;
    try {
      while (!this.destroyed && A > 0) {
        let B = this.parent;
        let Q = B && B.files;
        if (Q && Q.length > 0) {
          let {
            path: Z,
            depth: G
          } = B;
          let Y = Q.splice(0, A).map(W => this._formatEntry(W, Z));
          let I = await Promise.all(Y);
          for (let W of I) {
            if (!W) {
              continue;
            }
            if (this.destroyed) {
              return;
            }
            let J = await this._getEntryType(W);
            if (J === "directory" && this._directoryFilter(W)) {
              if (G <= this._maxDepth) {
                this.parents.push(this._exploreDir(W.fullPath, G + 1));
              }
              if (this._wantsDir) {
                this.push(W);
                A--;
              }
            } else if ((J === "file" || this._includeAsFile(W)) && this._fileFilter(W)) {
              if (this._wantsFile) {
                this.push(W);
                A--;
              }
            }
          }
        } else {
          let Z = this.parents.pop();
          if (!Z) {
            this.push(null);
            break;
          }
          this.parent = await Z;
          if (this.destroyed) {
            return;
          }
        }
      }
    } catch (B) {
      this.destroy(B);
    } finally {
      this.reading = false;
    }
  }