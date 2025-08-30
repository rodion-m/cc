(Q78, JIA) => {
  function C79(A) {
    let B = {
      $pattern: /\.?\w+/,
      keyword: "abstract add and array as asc aspect assembly async begin break block by case class concat const copy constructor continue create default delegate desc distinct div do downto dynamic each else empty end ensure enum equals event except exit extension external false final finalize finalizer finally flags for forward from function future global group has if implementation implements implies in index inherited inline interface into invariants is iterator join locked locking loop matching method mod module namespace nested new nil not notify nullable of old on operator or order out override parallel params partial pinned private procedure property protected public queryable raise read readonly record reintroduce remove repeat require result reverse sealed select self sequence set shl shr skip static step soft take then to true try tuple type union unit unsafe until uses using var virtual raises volatile where while with write xor yield await mapped deprecated stdcall cdecl pascal register safecall overload library platform reference packed strict published autoreleasepool selector strong weak unretained"
    };
    let Q = A.COMMENT(/\{/, /\}/, {
      relevance: 0
    });
    let Z = A.COMMENT("\\(\\*", "\\*\\)", {
      relevance: 10
    });
    let G = {
      className: "string",
      begin: "'",
      end: "'",
      contains: [{
        begin: "''"
      }]
    };
    let Y = {
      className: "string",
      begin: "(#\\d+)+"
    };
    let I = {
      className: "function",
      beginKeywords: "function constructor destructor procedure method",
      end: "[:;]",
      keywords: "function constructor|10 destructor|10 procedure|10 method|10",
      contains: [A.TITLE_MODE, {
        className: "params",
        begin: "\\(",
        end: "\\)",
        keywords: B,
        contains: [G, Y]
      }, Q, Z]
    };
    return {
      name: "Oxygene",
      case_insensitive: true,
      keywords: B,
      illegal: "(\"|\\$[G-Zg-z]|\\/\\*|</|=>|->)",
      contains: [Q, Z, A.C_LINE_COMMENT_MODE, G, Y, A.NUMBER_MODE, I, {
        className: "class",
        begin: "=\\bclass\\b",
        end: "end;",
        keywords: B,
        contains: [G, Y, Q, Z, A.C_LINE_COMMENT_MODE, I]
      }]
    };
  }
  JIA.exports = C79;
}