(G38, TJA) => {
  function RJA(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function o39(...A) {
    return A.map(Q => RJA(Q)).join("");
  }
  function t39(...A) {
    return "(" + A.map(Q => RJA(Q)).join("|") + ")";
  }
  function e39(A) {
    let B = "lcase month vartype instrrev ubound setlocale getobject rgb getref string weekdayname rnd dateadd monthname now day minute isarray cbool round formatcurrency conversions csng timevalue second year space abs clng timeserial fixs len asc isempty maths dateserial atn timer isobject filter weekday datevalue ccur isdate instr datediff formatdatetime replace isnull right sgn array snumeric log cdbl hex chr lbound msgbox ucase getlocale cos cdate cbyte rtrim join hour oct typename trim strcomp int createobject loadpicture tan formatnumber mid split  cint sin datepart ltrim sqr time derived eval date formatpercent exp inputbox left ascw chrw regexp cstr err".split(" ");
    let Q = ["server", "response", "request", "scriptengine", "scriptenginebuildversion", "scriptengineminorversion", "scriptenginemajorversion"];
    let Z = {
      begin: o39(t39(...B), "\\s*\\("),
      relevance: 0,
      keywords: {
        built_in: B
      }
    };
    return {
      name: "VBScript",
      aliases: ["vbs"],
      case_insensitive: true,
      keywords: {
        keyword: "call class const dim do loop erase execute executeglobal exit for each next function if then else on error option explicit new private property let get public randomize redim rem select case set stop sub while wend with end to elseif is or xor and not class_initialize class_terminate default preserve in me byval byref step resume goto",
        built_in: Q,
        literal: "true false null nothing empty"
      },
      illegal: "//",
      contains: [Z, A.inherit(A.QUOTE_STRING_MODE, {
        contains: [{
          begin: "\"\""
        }]
      }), A.COMMENT(/'/, /$/, {
        relevance: 0
      }), A.C_NUMBER_MODE]
    };
  }
  TJA.exports = e39;
}