R$5 => {
  R$5.isValidName = M$5;
  R$5.isValidQName = O$5;
  var E$5 = /^[_:A-Za-z][-.:\w]+$/;
  var $$5 = /^([_A-Za-z][-.\w]+|[_A-Za-z][-.\w]+:[_A-Za-z][-.\w]+)$/;
  var NI1 = "_A-Za-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�";
  var LI1 = "-._A-Za-z0-9·À-ÖØ-öø-˿̀-ͽͿ-῿‌‍‿⁀⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�";
  var jd = "[" + NI1 + "][" + LI1 + "]*";
  var xO0 = NI1 + ":";
  var vO0 = LI1 + ":";
  var w$5 = new RegExp("^[" + xO0 + "][" + vO0 + "]*$");
  var q$5 = new RegExp("^(" + jd + "|" + jd + ":" + jd + ")$");
  var XbB = /[\uD800-\uDB7F\uDC00-\uDFFF]/;
  var FbB = /[\uD800-\uDB7F\uDC00-\uDFFF]/g;
  var VbB = /[\uD800-\uDB7F][\uDC00-\uDFFF]/g;
  NI1 += "\uD800-󯰀-\uDFFF";
  LI1 += "\uD800-󯰀-\uDFFF";
  jd = "[" + NI1 + "][" + LI1 + "]*";
  xO0 = NI1 + ":";
  vO0 = LI1 + ":";
  var N$5 = new RegExp("^[" + xO0 + "][" + vO0 + "]*$");
  var L$5 = new RegExp("^(" + jd + "|" + jd + ":" + jd + ")$");
  function M$5(A) {
    if (E$5.test(A)) {
      return true;
    }
    if (w$5.test(A)) {
      return true;
    }
    if (!XbB.test(A)) {
      return false;
    }
    if (!N$5.test(A)) {
      return false;
    }
    var B = A.match(FbB);
    var Q = A.match(VbB);
    return Q !== null && Q.length * 2 === B.length;
  }
  function O$5(A) {
    if ($$5.test(A)) {
      return true;
    }
    if (q$5.test(A)) {
      return true;
    }
    if (!XbB.test(A)) {
      return false;
    }
    if (!L$5.test(A)) {
      return false;
    }
    var B = A.match(FbB);
    var Q = A.match(VbB);
    return Q !== null && Q.length * 2 === B.length;
  }
}