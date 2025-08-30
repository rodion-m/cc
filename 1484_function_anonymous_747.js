(n78, tWA) => {
  function aWA(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function Ci(A) {
    return T7("(?=", A, ")");
  }
  function T7(...A) {
    return A.map(Q => aWA(Q)).join("");
  }
  function lF(...A) {
    return "(" + A.map(Q => aWA(Q)).join("|") + ")";
  }
  var Rr1 = A => T7(/\b/, A, /\w$/.test(A) ? /\b/ : /\B/);
  var pWA = ["Protocol", "Type"].map(Rr1);
  var Nr1 = ["init", "self"].map(Rr1);
  var T39 = ["Any", "Self"];
  var Lr1 = ["associatedtype", "async", "await", /as\?/, /as!/, "as", "break", "case", "catch", "class", "continue", "convenience", "default", "defer", "deinit", "didSet", "do", "dynamic", "else", "enum", "extension", "fallthrough", /fileprivate\(set\)/, "fileprivate", "final", "for", "func", "get", "guard", "if", "import", "indirect", "infix", /init\?/, /init!/, "inout", /internal\(set\)/, "internal", "in", "is", "lazy", "let", "mutating", "nonmutating", /open\(set\)/, "open", "operator", "optional", "override", "postfix", "precedencegroup", "prefix", /private\(set\)/, "private", "protocol", /public\(set\)/, "public", "repeat", "required", "rethrows", "return", "set", "some", "static", "struct", "subscript", "super", "switch", "throws", "throw", /try\?/, /try!/, "try", "typealias", /unowned\(safe\)/, /unowned\(unsafe\)/, "unowned", "var", "weak", "where", "while", "willSet"];
  var iWA = ["false", "nil", "true"];
  var P39 = ["assignment", "associativity", "higherThan", "left", "lowerThan", "none", "right"];
  var S39 = ["#colorLiteral", "#column", "#dsohandle", "#else", "#elseif", "#endif", "#error", "#file", "#fileID", "#fileLiteral", "#filePath", "#function", "#if", "#imageLiteral", "#keyPath", "#line", "#selector", "#sourceLocation", "#warn_unqualified_access", "#warning"];
  var nWA = ["abs", "all", "any", "assert", "assertionFailure", "debugPrint", "dump", "fatalError", "getVaList", "isKnownUniquelyReferenced", "max", "min", "numericCast", "pointwiseMax", "pointwiseMin", "precondition", "preconditionFailure", "print", "readLine", "repeatElement", "sequence", "stride", "swap", "swift_unboxFromSwiftValueWithType", "transcode", "type", "unsafeBitCast", "unsafeDowncast", "withExtendedLifetime", "withUnsafeMutablePointer", "withUnsafePointer", "withVaList", "withoutActuallyEscaping", "zip"];
  var sWA = lF(/[/=\-+!*%<>&|^~?]/, /[\u00A1-\u00A7]/, /[\u00A9\u00AB]/, /[\u00AC\u00AE]/, /[\u00B0\u00B1]/, /[\u00B6\u00BB\u00BF\u00D7\u00F7]/, /[\u2016-\u2017]/, /[\u2020-\u2027]/, /[\u2030-\u203E]/, /[\u2041-\u2053]/, /[\u2055-\u205E]/, /[\u2190-\u23FF]/, /[\u2500-\u2775]/, /[\u2794-\u2BFF]/, /[\u2E00-\u2E7F]/, /[\u3001-\u3003]/, /[\u3008-\u3020]/, /[\u3030]/);
  var rWA = lF(sWA, /[\u0300-\u036F]/, /[\u1DC0-\u1DFF]/, /[\u20D0-\u20FF]/, /[\uFE00-\uFE0F]/, /[\uFE20-\uFE2F]/);
  var Mr1 = T7(sWA, rWA, "*");
  var oWA = lF(/[a-zA-Z_]/, /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/, /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/, /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/, /[\u1E00-\u1FFF]/, /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/, /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/, /[\u2C00-\u2DFF\u2E80-\u2FFF]/, /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/, /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/, /[\uFE47-\uFEFE\uFF00-\uFFFD]/);
  var Vz1 = lF(oWA, /\d/, /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/);
  var PR = T7(oWA, Vz1, "*");
  var Or1 = T7(/[A-Z]/, Vz1, "*");
  var j39 = ["autoclosure", T7(/convention\(/, lF("swift", "block", "c"), /\)/), "discardableResult", "dynamicCallable", "dynamicMemberLookup", "escaping", "frozen", "GKInspectable", "IBAction", "IBDesignable", "IBInspectable", "IBOutlet", "IBSegueAction", "inlinable", "main", "nonobjc", "NSApplicationMain", "NSCopying", "NSManaged", T7(/objc\(/, PR, /\)/), "objc", "objcMembers", "propertyWrapper", "requires_stored_property_inits", "testable", "UIApplicationMain", "unknown", "usableFromInline"];
  var y39 = ["iOS", "iOSApplicationExtension", "macOS", "macOSApplicationExtension", "macCatalyst", "macCatalystApplicationExtension", "watchOS", "watchOSApplicationExtension", "tvOS", "tvOSApplicationExtension", "swift"];
  function k39(A) {
    let B = {
      match: /\s+/,
      relevance: 0
    };
    let Q = A.COMMENT("/\\*", "\\*/", {
      contains: ["self"]
    });
    let Z = [A.C_LINE_COMMENT_MODE, Q];
    let G = {
      className: "keyword",
      begin: T7(/\./, Ci(lF(...pWA, ...Nr1))),
      end: lF(...pWA, ...Nr1),
      excludeBegin: true
    };
    let Y = {
      match: T7(/\./, lF(...Lr1)),
      relevance: 0
    };
    let I = Lr1.filter(G1 => typeof G1 === "string").concat(["_|0"]);
    let W = Lr1.filter(G1 => typeof G1 !== "string").concat(T39).map(Rr1);
    let J = {
      variants: [{
        className: "keyword",
        match: lF(...W, ...Nr1)
      }]
    };
    let X = {
      $pattern: lF(/\b\w+/, /#\w+/),
      keyword: I.concat(S39),
      literal: iWA
    };
    let F = [G, Y, J];
    let V = {
      match: T7(/\./, lF(...nWA)),
      relevance: 0
    };
    let K = {
      className: "built_in",
      match: T7(/\b/, lF(...nWA), /(?=\()/)
    };
    let H = [V, K];
    let z = {
      match: /->/,
      relevance: 0
    };
    let D = {
      className: "operator",
      relevance: 0,
      variants: [{
        match: Mr1
      }, {
        match: `\\.(\\.|${rWA})+`
      }]
    };
    let C = [z, D];
    let w = "([0-9]_*)+";
    let L = "([0-9a-fA-F]_*)+";
    let N = {
      className: "number",
      relevance: 0,
      variants: [{
        match: "\\b(([0-9]_*)+)(\\.(([0-9]_*)+))?([eE][+-]?(([0-9]_*)+))?\\b"
      }, {
        match: "\\b0x(([0-9a-fA-F]_*)+)(\\.(([0-9a-fA-F]_*)+))?([pP][+-]?(([0-9]_*)+))?\\b"
      }, {
        match: /\b0o([0-7]_*)+\b/
      }, {
        match: /\b0b([01]_*)+\b/
      }]
    };
    let T = (G1 = "") => ({
      className: "subst",
      variants: [{
        match: T7(/\\/, G1, /[0\\tnr"']/)
      }, {
        match: T7(/\\/, G1, /u\{[0-9a-fA-F]{1,8}\}/)
      }]
    });
    let M = (G1 = "") => ({
      className: "subst",
      match: T7(/\\/, G1, /[\t ]*(?:[\r\n]|\r\n)/)
    });
    let P = (G1 = "") => ({
      className: "subst",
      label: "interpol",
      begin: T7(/\\/, G1, /\(/),
      end: /\)/
    });
    let _ = (G1 = "") => ({
      begin: T7(G1, /"""/),
      end: T7(/"""/, G1),
      contains: [T(G1), M(G1), P(G1)]
    });
    let b = (G1 = "") => ({
      begin: T7(G1, /"/),
      end: T7(/"/, G1),
      contains: [T(G1), P(G1)]
    });
    let j = {
      className: "string",
      variants: [_(), _("#"), _("##"), _("###"), b(), b("#"), b("##"), b("###")]
    };
    let l = {
      match: T7(/`/, PR, /`/)
    };
    let u = {
      className: "variable",
      match: /\$\d+/
    };
    let o = {
      className: "variable",
      match: `\\$${Vz1}+`
    };
    let m = [l, u, o];
    let S = {
      match: /(@|#)available/,
      className: "keyword",
      starts: {
        contains: [{
          begin: /\(/,
          end: /\)/,
          keywords: y39,
          contains: [...C, N, j]
        }]
      }
    };
    let a = {
      className: "keyword",
      match: T7(/@/, lF(...j39))
    };
    let W1 = {
      className: "meta",
      match: T7(/@/, PR)
    };
    let I1 = [S, a, W1];
    let P1 = {
      match: Ci(/\b[A-Z]/),
      relevance: 0,
      contains: [{
        className: "type",
        match: T7(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/, Vz1, "+")
      }, {
        className: "type",
        match: Or1,
        relevance: 0
      }, {
        match: /[?!]+/,
        relevance: 0
      }, {
        match: /\.\.\./,
        relevance: 0
      }, {
        match: T7(/\s+&\s+/, Ci(Or1)),
        relevance: 0
      }]
    };
    let n1 = {
      begin: /</,
      end: />/,
      keywords: X,
      contains: [...Z, ...F, ...I1, z, P1]
    };
    P1.contains.push(n1);
    let Y0 = {
      match: T7(PR, /\s*:/),
      keywords: "_|0",
      relevance: 0
    };
    let R0 = {
      begin: /\(/,
      end: /\)/,
      relevance: 0,
      keywords: X,
      contains: ["self", Y0, ...Z, ...F, ...H, ...C, N, j, ...m, ...I1, P1]
    };
    let q0 = {
      beginKeywords: "func",
      contains: [{
        className: "title",
        match: lF(l.match, PR, Mr1),
        endsParent: true,
        relevance: 0
      }, B]
    };
    let H1 = {
      begin: /</,
      end: />/,
      contains: [...Z, P1]
    };
    let m1 = {
      begin: lF(Ci(T7(PR, /\s*:/)), Ci(T7(PR, /\s+/, PR, /\s*:/))),
      end: /:/,
      relevance: 0,
      contains: [{
        className: "keyword",
        match: /\b_\b/
      }, {
        className: "params",
        match: PR
      }]
    };
    let k1 = {
      begin: /\(/,
      end: /\)/,
      keywords: X,
      contains: [m1, ...Z, ...F, ...C, N, j, ...I1, P1, R0],
      endsParent: true,
      illegal: /["']/
    };
    let I0 = {
      className: "function",
      match: Ci(/\bfunc\b/),
      contains: [q0, H1, k1, B],
      illegal: [/\[/, /%/]
    };
    let F0 = {
      className: "function",
      match: /\b(subscript|init[?!]?)\s*(?=[<(])/,
      keywords: {
        keyword: "subscript init init? init!",
        $pattern: /\w+[?!]?/
      },
      contains: [H1, k1, B],
      illegal: /\[|%/
    };
    let H0 = {
      beginKeywords: "operator",
      end: A.MATCH_NOTHING_RE,
      contains: [{
        className: "title",
        match: Mr1,
        endsParent: true,
        relevance: 0
      }]
    };
    let A1 = {
      beginKeywords: "precedencegroup",
      end: A.MATCH_NOTHING_RE,
      contains: [{
        className: "title",
        match: Or1,
        relevance: 0
      }, {
        begin: /{/,
        end: /}/,
        relevance: 0,
        endsParent: true,
        keywords: [...P39, ...iWA],
        contains: [P1]
      }]
    };
    for (let G1 of j.variants) {
      let F1 = G1.contains.find(N1 => N1.label === "interpol");
      F1.keywords = X;
      let h1 = [...F, ...H, ...C, N, j, ...m];
      F1.contains = [...h1, {
        begin: /\(/,
        end: /\)/,
        contains: ["self", ...h1]
      }];
    }
    return {
      name: "Swift",
      keywords: X,
      contains: [...Z, I0, F0, {
        className: "class",
        beginKeywords: "struct protocol class extension enum",
        end: "\\{",
        excludeEnd: true,
        keywords: X,
        contains: [A.inherit(A.TITLE_MODE, {
          begin: /[A-Za-z$_][\u00C0-\u02B80-9A-Za-z$_]*/
        }), ...F]
      }, H0, A1, {
        beginKeywords: "import",
        end: /$/,
        contains: [...Z],
        relevance: 0
      }, ...F, ...H, ...C, N, j, ...m, ...I1, P1, R0]
    };
  }
  tWA.exports = k39;
}