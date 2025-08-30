(d68, D7A) => {
  function P49(A) {
    let Q = "[eE][-+]?\\d(_|\\d)*";
    let Z = "\\d(_|\\d)*(\\.\\d(_|\\d)*)?(" + Q + ")?";
    let G = "\\w+";
    let I = "\\b(" + ("\\d(_|\\d)*#\\w+(\\.\\w+)?#(" + Q + ")?") + "|" + Z + ")";
    let W = "[A-Za-z](_?[A-Za-z0-9.])*";
    let J = `[]\\{\\}%#'"`;
    let X = A.COMMENT("--", "$");
    let F = {
      begin: "\\s+:\\s+",
      end: "\\s*(:=|;|\\)|=>|$)",
      illegal: `[]\\{\\}%#'"`,
      contains: [{
        beginKeywords: "loop for declare others",
        endsParent: true
      }, {
        className: "keyword",
        beginKeywords: "not null constant access function procedure in out aliased exception"
      }, {
        className: "type",
        begin: "[A-Za-z](_?[A-Za-z0-9.])*",
        endsParent: true,
        relevance: 0
      }]
    };
    return {
      name: "Ada",
      case_insensitive: true,
      keywords: {
        keyword: "abort else new return abs elsif not reverse abstract end accept entry select access exception of separate aliased exit or some all others subtype and for out synchronized array function overriding at tagged generic package task begin goto pragma terminate body private then if procedure type case in protected constant interface is raise use declare range delay limited record when delta loop rem while digits renames with do mod requeue xor",
        literal: "True False"
      },
      contains: [X, {
        className: "string",
        begin: /"/,
        end: /"/,
        contains: [{
          begin: /""/,
          relevance: 0
        }]
      }, {
        className: "string",
        begin: /'.'/
      }, {
        className: "number",
        begin: I,
        relevance: 0
      }, {
        className: "symbol",
        begin: "'[A-Za-z](_?[A-Za-z0-9.])*"
      }, {
        className: "title",
        begin: "(\\bwith\\s+)?(\\bprivate\\s+)?\\bpackage\\s+(\\bbody\\s+)?",
        end: "(is|$)",
        keywords: "package body",
        excludeBegin: true,
        excludeEnd: true,
        illegal: `[]\\{\\}%#'"`
      }, {
        begin: "(\\b(with|overriding)\\s+)?\\b(function|procedure)\\s+",
        end: "(\\bis|\\bwith|\\brenames|\\)\\s*;)",
        keywords: "overriding function procedure with is renames return",
        returnBegin: true,
        contains: [X, {
          className: "title",
          begin: "(\\bwith\\s+)?\\b(function|procedure)\\s+",
          end: "(\\(|\\s+|$)",
          excludeBegin: true,
          excludeEnd: true,
          illegal: `[]\\{\\}%#'"`
        }, F, {
          className: "type",
          begin: "\\breturn\\s+",
          end: "(\\s+|;|$)",
          keywords: "return",
          excludeBegin: true,
          excludeEnd: true,
          endsParent: true,
          illegal: `[]\\{\\}%#'"`
        }]
      }, {
        className: "type",
        begin: "\\b(sub)?type\\s+",
        end: "\\s+",
        keywords: "type",
        excludeBegin: true,
        illegal: `[]\\{\\}%#'"`
      }, F]
    };
  }
  D7A.exports = P49;
}