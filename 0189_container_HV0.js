class HV0 extends M31 {
    constructor() {
      super(...arguments);
      this.enabledRegexp = /.*/g;
    }
    isEnabled(A) {
      return this.enabledRegexp.test(A);
    }
    makeLogger(A) {
      if (!this.enabledRegexp.test(A)) {
        return () => {};
      }
      return (B, ...Q) => {
        let G = `${rz.Colours.green}${A}${rz.Colours.reset}`;
        let Y = `${rz.Colours.yellow}${L31.pid}${rz.Colours.reset}`;
        let I;
        switch (B.severity) {
          case Dw.ERROR:
            I = `${rz.Colours.red}${B.severity}${rz.Colours.reset}`;
            break;
          case Dw.INFO:
            I = `${rz.Colours.magenta}${B.severity}${rz.Colours.reset}`;
            break;
          case Dw.WARNING:
            I = `${rz.Colours.yellow}${B.severity}${rz.Colours.reset}`;
            break;
          default:
            I = B.severity ?? Dw.DEFAULT;
            break;
        }
        let W = Si2.formatWithOptions({
          colors: rz.Colours.enabled
        }, ...Q);
        let J = Object.assign({}, B);
        delete J.severity;
        let X = Object.getOwnPropertyNames(J).length ? JSON.stringify(J) : "";
        let F = X ? `${rz.Colours.grey}${X}${rz.Colours.reset}` : "";
        console.error("%s [%s|%s] %s%s", Y, G, I, W, X ? ` ${F}` : "");
      };
    }
    setFilters() {
      let B = this.filters.join(",").replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^");
      this.enabledRegexp = new RegExp(`^${B}$`, "i");
    }
  }