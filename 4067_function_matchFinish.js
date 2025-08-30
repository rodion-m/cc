matchFinish(A, B) {
    if (this.#Z(A)) {
      return;
    }
    if (!this.includeChildMatches && this.#B?.add) {
      let G = `${A.relativePosix()}/**`;
      this.#B.add(G);
    }
    let Q = this.opts.absolute === undefined ? B : this.opts.absolute;
    this.seen.add(A);
    let Z = this.opts.mark && A.isDirectory() ? this.#Q : "";
    if (this.opts.withFileTypes) {
      this.matchEmit(A);
    } else if (Q) {
      let G = this.opts.posix ? A.fullpathPosix() : A.fullpath();
      this.matchEmit(G + Z);
    } else {
      let G = this.opts.posix ? A.relativePosix() : A.relative();
      let Y = this.opts.dotRelative && !G.startsWith(".." + this.#Q) ? "." + this.#Q : "";
      this.matchEmit(!G ? "." + Z : Y + G + Z);
    }
  }