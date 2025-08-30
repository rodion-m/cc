constructor(A, B = {}) {
    VQ1(A);
    B = B || {};
    this.options = B;
    this.pattern = A;
    this.platform = B.platform || s5A;
    this.isWindows = this.platform === "win32";
    this.windowsPathsNoEscape = !!B.windowsPathsNoEscape || B.allowWindowsEscape === false;
    if (this.windowsPathsNoEscape) {
      this.pattern = this.pattern.replace(/\\/g, "/");
    }
    this.preserveMultipleSlashes = !!B.preserveMultipleSlashes;
    this.regexp = null;
    this.negate = false;
    this.nonegate = !!B.nonegate;
    this.comment = false;
    this.empty = false;
    this.partial = !!B.partial;
    this.nocase = !!this.options.nocase;
    this.windowsNoMagicRoot = B.windowsNoMagicRoot !== undefined ? B.windowsNoMagicRoot : !!this.isWindows && !!this.nocase;
    this.globSet = [];
    this.globParts = [];
    this.set = [];
    this.make();
  }