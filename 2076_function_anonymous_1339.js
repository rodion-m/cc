(_L, AL2) => {
  var {
    MAX_SAFE_COMPONENT_LENGTH: yY0,
    MAX_SAFE_BUILD_LENGTH: qa4,
    MAX_LENGTH: Na4
  } = q81();
  var La4 = N81();
  _L = AL2.exports = {};
  var Ma4 = _L.re = [];
  var Oa4 = _L.safeRe = [];
  var DB = _L.src = [];
  var Ra4 = _L.safeSrc = [];
  var CB = _L.t = {};
  var Ta4 = 0;
  var kY0 = "[a-zA-Z0-9-]";
  var Pa4 = [["\\s", 1], ["\\d", Na4], [kY0, qa4]];
  var Sa4 = A => {
    for (let [B, Q] of Pa4) {
      A = A.split(`${B}*`).join(`${B}{0,${Q}}`).split(`${B}+`).join(`${B}{1,${Q}}`);
    }
    return A;
  };
  var Z4 = (A, B, Q) => {
    let Z = Sa4(B);
    let G = Ta4++;
    La4(A, G, B);
    CB[A] = G;
    DB[G] = B;
    Ra4[G] = Z;
    Ma4[G] = new RegExp(B, Q ? "g" : undefined);
    Oa4[G] = new RegExp(Z, Q ? "g" : undefined);
  };
  Z4("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  Z4("NUMERICIDENTIFIERLOOSE", "\\d+");
  Z4("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${kY0}*`);
  Z4("MAINVERSION", `(${DB[CB.NUMERICIDENTIFIER]})\\.(${DB[CB.NUMERICIDENTIFIER]})\\.(${DB[CB.NUMERICIDENTIFIER]})`);
  Z4("MAINVERSIONLOOSE", `(${DB[CB.NUMERICIDENTIFIERLOOSE]})\\.(${DB[CB.NUMERICIDENTIFIERLOOSE]})\\.(${DB[CB.NUMERICIDENTIFIERLOOSE]})`);
  Z4("PRERELEASEIDENTIFIER", `(?:${DB[CB.NUMERICIDENTIFIER]}|${DB[CB.NONNUMERICIDENTIFIER]})`);
  Z4("PRERELEASEIDENTIFIERLOOSE", `(?:${DB[CB.NUMERICIDENTIFIERLOOSE]}|${DB[CB.NONNUMERICIDENTIFIER]})`);
  Z4("PRERELEASE", `(?:-(${DB[CB.PRERELEASEIDENTIFIER]}(?:\\.${DB[CB.PRERELEASEIDENTIFIER]})*))`);
  Z4("PRERELEASELOOSE", `(?:-?(${DB[CB.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${DB[CB.PRERELEASEIDENTIFIERLOOSE]})*))`);
  Z4("BUILDIDENTIFIER", `${kY0}+`);
  Z4("BUILD", `(?:\\+(${DB[CB.BUILDIDENTIFIER]}(?:\\.${DB[CB.BUILDIDENTIFIER]})*))`);
  Z4("FULLPLAIN", `v?${DB[CB.MAINVERSION]}${DB[CB.PRERELEASE]}?${DB[CB.BUILD]}?`);
  Z4("FULL", `^${DB[CB.FULLPLAIN]}$`);
  Z4("LOOSEPLAIN", `[v=\\s]*${DB[CB.MAINVERSIONLOOSE]}${DB[CB.PRERELEASELOOSE]}?${DB[CB.BUILD]}?`);
  Z4("LOOSE", `^${DB[CB.LOOSEPLAIN]}$`);
  Z4("GTLT", "((?:<|>)?=?)");
  Z4("XRANGEIDENTIFIERLOOSE", `${DB[CB.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  Z4("XRANGEIDENTIFIER", `${DB[CB.NUMERICIDENTIFIER]}|x|X|\\*`);
  Z4("XRANGEPLAIN", `[v=\\s]*(${DB[CB.XRANGEIDENTIFIER]})(?:\\.(${DB[CB.XRANGEIDENTIFIER]})(?:\\.(${DB[CB.XRANGEIDENTIFIER]})(?:${DB[CB.PRERELEASE]})?${DB[CB.BUILD]}?)?)?`);
  Z4("XRANGEPLAINLOOSE", `[v=\\s]*(${DB[CB.XRANGEIDENTIFIERLOOSE]})(?:\\.(${DB[CB.XRANGEIDENTIFIERLOOSE]})(?:\\.(${DB[CB.XRANGEIDENTIFIERLOOSE]})(?:${DB[CB.PRERELEASELOOSE]})?${DB[CB.BUILD]}?)?)?`);
  Z4("XRANGE", `^${DB[CB.GTLT]}\\s*${DB[CB.XRANGEPLAIN]}$`);
  Z4("XRANGELOOSE", `^${DB[CB.GTLT]}\\s*${DB[CB.XRANGEPLAINLOOSE]}$`);
  Z4("COERCEPLAIN", `(^|[^\\d])(\\d{1,${yY0}})(?:\\.(\\d{1,${yY0}}))?(?:\\.(\\d{1,${yY0}}))?`);
  Z4("COERCE", `${DB[CB.COERCEPLAIN]}(?:$|[^\\d])`);
  Z4("COERCEFULL", `${DB[CB.COERCEPLAIN]}(?:${DB[CB.PRERELEASE]})?(?:${DB[CB.BUILD]})?(?:$|[^\\d])`);
  Z4("COERCERTL", DB[CB.COERCE], true);
  Z4("COERCERTLFULL", DB[CB.COERCEFULL], true);
  Z4("LONETILDE", "(?:~>?)");
  Z4("TILDETRIM", `(\\s*)${DB[CB.LONETILDE]}\\s+`, true);
  _L.tildeTrimReplace = "$1~";
  Z4("TILDE", `^${DB[CB.LONETILDE]}${DB[CB.XRANGEPLAIN]}$`);
  Z4("TILDELOOSE", `^${DB[CB.LONETILDE]}${DB[CB.XRANGEPLAINLOOSE]}$`);
  Z4("LONECARET", "(?:\\^)");
  Z4("CARETTRIM", `(\\s*)${DB[CB.LONECARET]}\\s+`, true);
  _L.caretTrimReplace = "$1^";
  Z4("CARET", `^${DB[CB.LONECARET]}${DB[CB.XRANGEPLAIN]}$`);
  Z4("CARETLOOSE", `^${DB[CB.LONECARET]}${DB[CB.XRANGEPLAINLOOSE]}$`);
  Z4("COMPARATORLOOSE", `^${DB[CB.GTLT]}\\s*(${DB[CB.LOOSEPLAIN]})$|^$`);
  Z4("COMPARATOR", `^${DB[CB.GTLT]}\\s*(${DB[CB.FULLPLAIN]})$|^$`);
  Z4("COMPARATORTRIM", `(\\s*)${DB[CB.GTLT]}\\s*(${DB[CB.LOOSEPLAIN]}|${DB[CB.XRANGEPLAIN]})`, true);
  _L.comparatorTrimReplace = "$1$2$3";
  Z4("HYPHENRANGE", `^\\s*(${DB[CB.XRANGEPLAIN]})\\s+-\\s+(${DB[CB.XRANGEPLAIN]})\\s*$`);
  Z4("HYPHENRANGELOOSE", `^\\s*(${DB[CB.XRANGEPLAINLOOSE]})\\s+-\\s+(${DB[CB.XRANGEPLAINLOOSE]})\\s*$`);
  Z4("STAR", "(<|>)?=?\\s*\\*");
  Z4("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  Z4("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
}