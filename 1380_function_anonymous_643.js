(o58, uZA) => {
  function M59(A) {
    let Z = {
      $pattern: "[A-Z_][A-Z0-9_.]*",
      keyword: "IF DO WHILE ENDWHILE CALL ENDIF SUB ENDSUB GOTO REPEAT ENDREPEAT EQ LT GT NE GE LE OR XOR"
    };
    let G = {
      className: "meta",
      begin: "([O])([0-9]+)"
    };
    let Y = A.inherit(A.C_NUMBER_MODE, {
      begin: "([-+]?((\\.\\d+)|(\\d+)(\\.\\d*)?))|" + A.C_NUMBER_RE
    });
    let I = [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.COMMENT(/\(/, /\)/), Y, A.inherit(A.APOS_STRING_MODE, {
      illegal: null
    }), A.inherit(A.QUOTE_STRING_MODE, {
      illegal: null
    }), {
      className: "name",
      begin: "([G])([0-9]+\\.?[0-9]?)"
    }, {
      className: "name",
      begin: "([M])([0-9]+\\.?[0-9]?)"
    }, {
      className: "attr",
      begin: "(VC|VS|#)",
      end: "(\\d+)"
    }, {
      className: "attr",
      begin: "(VZOFX|VZOFY|VZOFZ)"
    }, {
      className: "built_in",
      begin: "(ATAN|ABS|ACOS|ASIN|SIN|COS|EXP|FIX|FUP|ROUND|LN|TAN)(\\[)",
      contains: [Y],
      end: "\\]"
    }, {
      className: "symbol",
      variants: [{
        begin: "N",
        end: "\\d+",
        illegal: "\\W"
      }]
    }];
    return {
      name: "G-code (ISO 6983)",
      aliases: ["nc"],
      case_insensitive: true,
      keywords: Z,
      contains: [{
        className: "meta",
        begin: "%"
      }, G].concat(I)
    };
  }
  uZA.exports = M59;
}