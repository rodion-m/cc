(W58, Y3A) => {
  function Q69(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function Z69(A) {
    return Hr1("(?=", A, ")");
  }
  function Qz1(A) {
    return Hr1("(", A, ")?");
  }
  function Hr1(...A) {
    return A.map(Q => Q69(Q)).join("");
  }
  function G69(A) {
    let B = A.COMMENT("//", "$", {
      contains: [{
        begin: /\\\n/
      }]
    });
    let Q = "decltype\\(auto\\)";
    let Z = "[a-zA-Z_]\\w*::";
    let G = "<[^<>]+>";
    let Y = "(decltype\\(auto\\)|" + Qz1("[a-zA-Z_]\\w*::") + "[a-zA-Z_]\\w*" + Qz1("<[^<>]+>") + ")";
    let I = {
      className: "keyword",
      begin: "\\b[a-z\\d_]*_t\\b"
    };
    let W = "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)";
    let J = {
      className: "string",
      variants: [{
        begin: "(u8?|U|L)?\"",
        end: "\"",
        illegal: "\\n",
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
        end: "'",
        illegal: "."
      }, A.END_SAME_AS_BEGIN({
        begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
        end: /\)([^()\\ ]{0,16})"/
      })]
    };
    let X = {
      className: "number",
      variants: [{
        begin: "\\b(0b[01']+)"
      }, {
        begin: "(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)"
      }, {
        begin: "(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
      }],
      relevance: 0
    };
    let F = {
      className: "meta",
      begin: /#\s*[a-z]+\b/,
      end: /$/,
      keywords: {
        "meta-keyword": "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"
      },
      contains: [{
        begin: /\\\n/,
        relevance: 0
      }, A.inherit(J, {
        className: "meta-string"
      }), {
        className: "meta-string",
        begin: /<.*?>/
      }, B, A.C_BLOCK_COMMENT_MODE]
    };
    let V = {
      className: "title",
      begin: Qz1("[a-zA-Z_]\\w*::") + A.IDENT_RE,
      relevance: 0
    };
    let K = Qz1("[a-zA-Z_]\\w*::") + A.IDENT_RE + "\\s*\\(";
    let z = {
      keyword: "int float while private char char8_t char16_t char32_t catch import module export virtual operator sizeof dynamic_cast|10 typedef const_cast|10 const for static_cast|10 union namespace unsigned long volatile static protected bool template mutable if public friend do goto auto void enum else break extern using asm case typeid wchar_t short reinterpret_cast|10 default double register explicit signed typename try this switch continue inline delete alignas alignof constexpr consteval constinit decltype concept co_await co_return co_yield requires noexcept static_assert thread_local restrict final override atomic_bool atomic_char atomic_schar atomic_uchar atomic_short atomic_ushort atomic_int atomic_uint atomic_long atomic_ulong atomic_llong atomic_ullong new throw return and and_eq bitand bitor compl not not_eq or or_eq xor xor_eq",
      built_in: "_Bool _Complex _Imaginary",
      _relevance_hints: ["asin", "atan2", "atan", "calloc", "ceil", "cosh", "cos", "exit", "exp", "fabs", "floor", "fmod", "fprintf", "fputs", "free", "frexp", "auto_ptr", "deque", "list", "queue", "stack", "vector", "map", "set", "pair", "bitset", "multiset", "multimap", "unordered_set", "fscanf", "future", "isalnum", "isalpha", "iscntrl", "isdigit", "isgraph", "islower", "isprint", "ispunct", "isspace", "isupper", "isxdigit", "tolower", "toupper", "labs", "ldexp", "log10", "log", "malloc", "realloc", "memchr", "memcmp", "memcpy", "memset", "modf", "pow", "printf", "putchar", "puts", "scanf", "sinh", "sin", "snprintf", "sprintf", "sqrt", "sscanf", "strcat", "strchr", "strcmp", "strcpy", "strcspn", "strlen", "strncat", "strncmp", "strncpy", "strpbrk", "strrchr", "strspn", "strstr", "tanh", "tan", "unordered_map", "unordered_multiset", "unordered_multimap", "priority_queue", "make_pair", "array", "shared_ptr", "abort", "terminate", "abs", "acos", "vfprintf", "vprintf", "vsprintf", "endl", "initializer_list", "unique_ptr", "complex", "imaginary", "std", "string", "wstring", "cin", "cout", "cerr", "clog", "stdin", "stdout", "stderr", "stringstream", "istringstream", "ostringstream"],
      literal: "true false nullptr NULL"
    };
    let D = {
      className: "function.dispatch",
      relevance: 0,
      keywords: z,
      begin: Hr1(/\b/, /(?!decltype)/, /(?!if)/, /(?!for)/, /(?!while)/, A.IDENT_RE, Z69(/\s*\(/))
    };
    let C = [D, F, I, B, A.C_BLOCK_COMMENT_MODE, X, J];
    let w = {
      variants: [{
        begin: /=/,
        end: /;/
      }, {
        begin: /\(/,
        end: /\)/
      }, {
        beginKeywords: "new throw return else",
        end: /;/
      }],
      keywords: z,
      contains: C.concat([{
        begin: /\(/,
        end: /\)/,
        keywords: z,
        contains: C.concat(["self"]),
        relevance: 0
      }]),
      relevance: 0
    };
    let L = {
      className: "function",
      begin: "(" + Y + "[\\*&\\s]+)+" + K,
      returnBegin: true,
      end: /[{;=]/,
      excludeEnd: true,
      keywords: z,
      illegal: /[^\w\s\*&:<>.]/,
      contains: [{
        begin: "decltype\\(auto\\)",
        keywords: z,
        relevance: 0
      }, {
        begin: K,
        returnBegin: true,
        contains: [V],
        relevance: 0
      }, {
        begin: /::/,
        relevance: 0
      }, {
        begin: /:/,
        endsWithParent: true,
        contains: [J, X]
      }, {
        className: "params",
        begin: /\(/,
        end: /\)/,
        keywords: z,
        relevance: 0,
        contains: [B, A.C_BLOCK_COMMENT_MODE, J, X, I, {
          begin: /\(/,
          end: /\)/,
          keywords: z,
          relevance: 0,
          contains: ["self", B, A.C_BLOCK_COMMENT_MODE, J, X, I]
        }]
      }, I, B, A.C_BLOCK_COMMENT_MODE, F]
    };
    return {
      name: "C++",
      aliases: ["cc", "c++", "h++", "hpp", "hh", "hxx", "cxx"],
      keywords: z,
      illegal: "</",
      classNameAliases: {
        "function.dispatch": "built_in"
      },
      contains: [].concat(w, L, D, C, [F, {
        begin: "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array)\\s*<",
        end: ">",
        keywords: z,
        contains: ["self", I]
      }, {
        begin: A.IDENT_RE + "::",
        keywords: z
      }, {
        className: "class",
        beginKeywords: "enum class struct union",
        end: /[{;:<>=]/,
        contains: [{
          beginKeywords: "final class struct"
        }, A.TITLE_MODE]
      }]),
      exports: {
        preprocessor: F,
        strings: J,
        keywords: z
      }
    };
  }
  function Y69(A) {
    let B = G69(A);
    let Q = ["c", "h"];
    let Z = ["cc", "c++", "h++", "hpp", "hh", "hxx", "cxx"];
    B.disableAutodetect = true;
    B.aliases = [];
    if (!A.getLanguage("c")) {
      B.aliases.push(...Q);
    }
    if (!A.getLanguage("cpp")) {
      B.aliases.push(...Z);
    }
    return B;
  }
  Y3A.exports = Y69;
}