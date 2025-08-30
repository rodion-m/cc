(Mx0, LX1) => {
  Mx0.formatArgs = QQQ;
  Mx0.save = ZQQ;
  Mx0.load = GQQ;
  Mx0.useColors = BQQ;
  Mx0.storage = YQQ();
  Mx0.destroy = (() => {
    let A = false;
    return () => {
      if (!A) {
        A = true;
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
    };
  })();
  Mx0.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];
  function BQQ() {
    if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
      return true;
    }
    if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
      return false;
    }
    let A;
    return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator !== "undefined" && navigator.userAgent && (A = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(A[1], 10) >= 31 || typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
  }
  function QQQ(A) {
    A[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + A[0] + (this.useColors ? "%c " : " ") + "+" + LX1.exports.humanize(this.diff);
    if (!this.useColors) {
      return;
    }
    let B = "color: " + this.color;
    A.splice(1, 0, B, "color: inherit");
    let Q = 0;
    let Z = 0;
    A[0].replace(/%[a-zA-Z%]/g, G => {
      if (G === "%%") {
        return;
      }
      Q++;
      if (G === "%c") {
        Z = Q;
      }
    });
    A.splice(Z, 0, B);
  }
  Mx0.log = console.debug || console.log || (() => {});
  function ZQQ(A) {
    try {
      if (A) {
        Mx0.storage.setItem("debug", A);
      } else {
        Mx0.storage.removeItem("debug");
      }
    } catch (B) {}
  }
  function GQQ() {
    let A;
    try {
      A = Mx0.storage.getItem("debug");
    } catch (B) {}
    if (!A && typeof process !== "undefined" && "env" in process) {
      A = process.env.DEBUG;
    }
    return A;
  }
  function YQQ() {
    try {
      return localStorage;
    } catch (A) {}
  }
  LX1.exports = jm1()(Mx0);
  var {
    formatters: IQQ
  } = LX1.exports;
  IQQ.j = function (A) {
    try {
      return JSON.stringify(A);
    } catch (B) {
      return "[UnexpectedJSONParseError]: " + B.message;
    }
  };
}