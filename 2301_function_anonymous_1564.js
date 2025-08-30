Oi2 => {
  Object.defineProperty(Oi2, "__esModule", {
    value: true
  });
  Oi2.Colours = undefined;
  class m4 {
    static isEnabled(A) {
      return A.isTTY && (typeof A.getColorDepth === "function" ? A.getColorDepth() > 2 : true);
    }
    static refresh() {
      m4.enabled = m4.isEnabled(process.stderr);
      if (!this.enabled) {
        m4.reset = "";
        m4.bright = "";
        m4.dim = "";
        m4.red = "";
        m4.green = "";
        m4.yellow = "";
        m4.blue = "";
        m4.magenta = "";
        m4.cyan = "";
        m4.white = "";
        m4.grey = "";
      } else {
        m4.reset = "[0m";
        m4.bright = "[1m";
        m4.dim = "[2m";
        m4.red = "[31m";
        m4.green = "[32m";
        m4.yellow = "[33m";
        m4.blue = "[34m";
        m4.magenta = "[35m";
        m4.cyan = "[36m";
        m4.white = "[37m";
        m4.grey = "[90m";
      }
    }
  }
  Oi2.Colours = m4;
  m4.enabled = false;
  m4.reset = "";
  m4.bright = "";
  m4.dim = "";
  m4.red = "";
  m4.green = "";
  m4.yellow = "";
  m4.blue = "";
  m4.magenta = "";
  m4.cyan = "";
  m4.white = "";
  m4.grey = "";
  m4.refresh();
}