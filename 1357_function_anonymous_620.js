(P58, n3A) => {
  function a69(A) {
    let B = "exports register file shl array record property for mod while set ally label uses raise not stored class safecall var interface or private static exit index inherited to else stdcall override shr asm far resourcestring finalization packed virtual out and protected library do xorwrite goto near function end div overload object unit begin string on inline repeat until destructor write message program with read initialization except default nil if case cdecl in downto threadvar of try pascal const external constructor type public then implementation finally published procedure absolute reintroduce operator as is abstract alias assembler bitpacked break continue cppdecl cvar enumerator experimental platform deprecated unimplemented dynamic export far16 forward generic helper implements interrupt iochecks local name nodefault noreturn nostackframe oldfpccall otherwise saveregisters softfloat specialize strict unaligned varargs ";
    let Q = [A.C_LINE_COMMENT_MODE, A.COMMENT(/\{/, /\}/, {
      relevance: 0
    }), A.COMMENT(/\(\*/, /\*\)/, {
      relevance: 10
    })];
    let Z = {
      className: "meta",
      variants: [{
        begin: /\{\$/,
        end: /\}/
      }, {
        begin: /\(\*\$/,
        end: /\*\)/
      }]
    };
    let G = {
      className: "string",
      begin: /'/,
      end: /'/,
      contains: [{
        begin: /''/
      }]
    };
    let Y = {
      className: "number",
      relevance: 0,
      variants: [{
        begin: "\\$[0-9A-Fa-f]+"
      }, {
        begin: "&[0-7]+"
      }, {
        begin: "%[01]+"
      }]
    };
    let I = {
      className: "string",
      begin: /(#\d+)+/
    };
    let W = {
      begin: A.IDENT_RE + "\\s*=\\s*class\\s*\\(",
      returnBegin: true,
      contains: [A.TITLE_MODE]
    };
    let J = {
      className: "function",
      beginKeywords: "function constructor destructor procedure",
      end: /[:;]/,
      keywords: "function constructor|10 destructor|10 procedure|10",
      contains: [A.TITLE_MODE, {
        className: "params",
        begin: /\(/,
        end: /\)/,
        keywords: B,
        contains: [G, I, Z].concat(Q)
      }, Z].concat(Q)
    };
    return {
      name: "Delphi",
      aliases: ["dpr", "dfm", "pas", "pascal", "freepascal", "lazarus", "lpr", "lfm"],
      case_insensitive: true,
      keywords: B,
      illegal: /"|\$[G-Zg-z]|\/\*|<\/|\|/,
      contains: [G, I, A.NUMBER_MODE, Y, W, J, Z].concat(Q)
    };
  }
  n3A.exports = a69;
}