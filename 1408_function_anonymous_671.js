(O88, nGA) => {
  function L89(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function M89(...A) {
    return "(" + A.map(Q => L89(Q)).join("|") + ")";
  }
  function O89(A) {
    let B = M89(...["(?:NeedsTeXFormat|RequirePackage|GetIdInfo)", "Provides(?:Expl)?(?:Package|Class|File)", "(?:DeclareOption|ProcessOptions)", "(?:documentclass|usepackage|input|include)", "makeat(?:letter|other)", "ExplSyntax(?:On|Off)", "(?:new|renew|provide)?command", "(?:re)newenvironment", "(?:New|Renew|Provide|Declare)(?:Expandable)?DocumentCommand", "(?:New|Renew|Provide|Declare)DocumentEnvironment", "(?:(?:e|g|x)?def|let)", "(?:begin|end)", "(?:part|chapter|(?:sub){0,2}section|(?:sub)?paragraph)", "caption", "(?:label|(?:eq|page|name)?ref|(?:paren|foot|super)?cite)", "(?:alpha|beta|[Gg]amma|[Dd]elta|(?:var)?epsilon|zeta|eta|[Tt]heta|vartheta)", "(?:iota|(?:var)?kappa|[Ll]ambda|mu|nu|[Xx]i|[Pp]i|varpi|(?:var)rho)", "(?:[Ss]igma|varsigma|tau|[Uu]psilon|[Pp]hi|varphi|chi|[Pp]si|[Oo]mega)", "(?:frac|sum|prod|lim|infty|times|sqrt|leq|geq|left|right|middle|[bB]igg?)", "(?:[lr]angle|q?quad|[lcvdi]?dots|d?dot|hat|tilde|bar)"].map(j => j + "(?![a-zA-Z@:_])"));
    let Q = new RegExp(["(?:__)?[a-zA-Z]{2,}_[a-zA-Z](?:_?[a-zA-Z])+:[a-zA-Z]*", "[lgc]__?[a-zA-Z](?:_?[a-zA-Z])*_[a-zA-Z]{2,}", "[qs]__?[a-zA-Z](?:_?[a-zA-Z])+", "use(?:_i)?:[a-zA-Z]*", "(?:else|fi|or):", "(?:if|cs|exp):w", "(?:hbox|vbox):n", "::[a-zA-Z]_unbraced", "::[a-zA-Z:]"].map(j => j + "(?![a-zA-Z:_])").join("|"));
    let Z = [{
      begin: /[a-zA-Z@]+/
    }, {
      begin: /[^a-zA-Z@]?/
    }];
    let G = [{
      begin: /\^{6}[0-9a-f]{6}/
    }, {
      begin: /\^{5}[0-9a-f]{5}/
    }, {
      begin: /\^{4}[0-9a-f]{4}/
    }, {
      begin: /\^{3}[0-9a-f]{3}/
    }, {
      begin: /\^{2}[0-9a-f]{2}/
    }, {
      begin: /\^{2}[\u0000-\u007f]/
    }];
    let Y = {
      className: "keyword",
      begin: /\\/,
      relevance: 0,
      contains: [{
        endsParent: true,
        begin: B
      }, {
        endsParent: true,
        begin: Q
      }, {
        endsParent: true,
        variants: G
      }, {
        endsParent: true,
        relevance: 0,
        variants: Z
      }]
    };
    let I = {
      className: "params",
      relevance: 0,
      begin: /#+\d?/
    };
    let W = {
      variants: G
    };
    let J = {
      className: "built_in",
      relevance: 0,
      begin: /[$&^_]/
    };
    let X = {
      className: "meta",
      begin: "% !TeX",
      end: "$",
      relevance: 10
    };
    let F = A.COMMENT("%", "$", {
      relevance: 0
    });
    let V = [Y, I, W, J, X, F];
    let K = {
      begin: /\{/,
      end: /\}/,
      relevance: 0,
      contains: ["self", ...V]
    };
    let H = A.inherit(K, {
      relevance: 0,
      endsParent: true,
      contains: [K, ...V]
    });
    let z = {
      begin: /\[/,
      end: /\]/,
      endsParent: true,
      relevance: 0,
      contains: [K, ...V]
    };
    let D = {
      begin: /\s+/,
      relevance: 0
    };
    let C = [H];
    let w = [z];
    let L = function (j, l) {
      return {
        contains: [D],
        starts: {
          relevance: 0,
          contains: j,
          starts: l
        }
      };
    };
    let N = function (j, l) {
      return {
        begin: "\\\\" + j + "(?![a-zA-Z@:_])",
        keywords: {
          $pattern: /\\[a-zA-Z]+/,
          keyword: "\\" + j
        },
        relevance: 0,
        contains: [D],
        starts: l
      };
    };
    let T = function (j, l) {
      return A.inherit({
        begin: "\\\\begin(?=[ \t]*(\\r?\\n[ \t]*)?\\{" + j + "\\})",
        keywords: {
          $pattern: /\\[a-zA-Z]+/,
          keyword: "\\begin"
        },
        relevance: 0
      }, L(C, l));
    };
    let M = (j = "string") => {
      return A.END_SAME_AS_BEGIN({
        className: j,
        begin: /(.|\r?\n)/,
        end: /(.|\r?\n)/,
        excludeBegin: true,
        excludeEnd: true,
        endsParent: true
      });
    };
    let P = function (j) {
      return {
        className: "string",
        end: "(?=\\\\end\\{" + j + "\\})"
      };
    };
    let _ = (j = "string") => {
      return {
        relevance: 0,
        begin: /\{/,
        starts: {
          endsParent: true,
          contains: [{
            className: j,
            end: /(?=\})/,
            endsParent: true,
            contains: [{
              begin: /\{/,
              end: /\}/,
              relevance: 0,
              contains: ["self"]
            }]
          }]
        }
      };
    };
    let b = [...["verb", "lstinline"].map(j => N(j, {
      contains: [M()]
    })), N("mint", L(C, {
      contains: [M()]
    })), N("mintinline", L(C, {
      contains: [_(), M()]
    })), N("url", {
      contains: [_("link"), _("link")]
    }), N("hyperref", {
      contains: [_("link")]
    }), N("href", L(w, {
      contains: [_("link")]
    })), ...[].concat(...["", "\\*"].map(j => [T("verbatim" + j, P("verbatim" + j)), T("filecontents" + j, L(C, P("filecontents" + j))), ...["", "B", "L"].map(l => T(l + "Verbatim" + j, L(w, P(l + "Verbatim" + j))))])), T("minted", L(w, L(C, P("minted"))))];
    return {
      name: "LaTeX",
      aliases: ["tex"],
      contains: [...b, ...V]
    };
  }
  nGA.exports = O89;
}