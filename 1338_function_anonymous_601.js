(X58, X3A) => {
  function X69(A) {
    let B = "div mod in and or not xor asserterror begin case do downto else end exit for if of repeat then to until while with var";
    let Q = "false true";
    let Z = [A.C_LINE_COMMENT_MODE, A.COMMENT(/\{/, /\}/, {
      relevance: 0
    }), A.COMMENT(/\(\*/, /\*\)/, {
      relevance: 10
    })];
    let G = {
      className: "string",
      begin: /'/,
      end: /'/,
      contains: [{
        begin: /''/
      }]
    };
    let Y = {
      className: "string",
      begin: /(#\d+)+/
    };
    let I = {
      className: "number",
      begin: "\\b\\d+(\\.\\d+)?(DT|D|T)",
      relevance: 0
    };
    let W = {
      className: "string",
      begin: "\"",
      end: "\""
    };
    let J = {
      className: "function",
      beginKeywords: "procedure",
      end: /[:;]/,
      keywords: "procedure|10",
      contains: [A.TITLE_MODE, {
        className: "params",
        begin: /\(/,
        end: /\)/,
        keywords: B,
        contains: [G, Y]
      }].concat(Z)
    };
    let X = {
      className: "class",
      begin: "OBJECT (Table|Form|Report|Dataport|Codeunit|XMLport|MenuSuite|Page|Query) (\\d+) ([^\\r\\n]+)",
      returnBegin: true,
      contains: [A.TITLE_MODE, J]
    };
    return {
      name: "C/AL",
      case_insensitive: true,
      keywords: {
        keyword: B,
        literal: "false true"
      },
      illegal: /\/\*/,
      contains: [G, Y, I, W, A.NUMBER_MODE, X, J]
    };
  }
  X3A.exports = X69;
}