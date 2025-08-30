(W88, WGA) => {
  function u59(A) {
    let B = {
      variants: [A.COMMENT("--", "$"), A.COMMENT(/\{-/, /-\}/, {
        contains: ["self"]
      })]
    };
    let Q = {
      className: "meta",
      begin: /\{-#/,
      end: /#-\}/
    };
    let Z = {
      className: "meta",
      begin: "^#",
      end: "$"
    };
    let G = {
      className: "type",
      begin: "\\b[A-Z][\\w']*",
      relevance: 0
    };
    let Y = {
      begin: "\\(",
      end: "\\)",
      illegal: "\"",
      contains: [Q, Z, {
        className: "type",
        begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
      }, A.inherit(A.TITLE_MODE, {
        begin: "[_a-z][\\w']*"
      }), B]
    };
    let I = {
      begin: /\{/,
      end: /\}/,
      contains: Y.contains
    };
    return {
      name: "Haskell",
      aliases: ["hs"],
      keywords: "let in if then else case of where do module import hiding qualified type data newtype deriving class instance as default infix infixl infixr foreign export ccall stdcall cplusplus jvm dotnet safe unsafe family forall mdo proc rec",
      contains: [{
        beginKeywords: "module",
        end: "where",
        keywords: "module where",
        contains: [Y, B],
        illegal: "\\W\\.|;"
      }, {
        begin: "\\bimport\\b",
        end: "$",
        keywords: "import qualified as hiding",
        contains: [Y, B],
        illegal: "\\W\\.|;"
      }, {
        className: "class",
        begin: "^(\\s*)?(class|instance)\\b",
        end: "where",
        keywords: "class family instance where",
        contains: [G, Y, B]
      }, {
        className: "class",
        begin: "\\b(data|(new)?type)\\b",
        end: "$",
        keywords: "data family type newtype deriving",
        contains: [Q, G, Y, I, B]
      }, {
        beginKeywords: "default",
        end: "$",
        contains: [G, Y, B]
      }, {
        beginKeywords: "infix infixl infixr",
        end: "$",
        contains: [A.C_NUMBER_MODE, B]
      }, {
        begin: "\\bforeign\\b",
        end: "$",
        keywords: "foreign import export ccall stdcall cplusplus jvm dotnet safe unsafe",
        contains: [G, A.QUOTE_STRING_MODE, B]
      }, {
        className: "meta",
        begin: "#!\\/usr\\/bin\\/env runhaskell",
        end: "$"
      }, Q, Z, A.QUOTE_STRING_MODE, A.C_NUMBER_MODE, G, A.inherit(A.TITLE_MODE, {
        begin: "^[_a-z][\\w']*"
      }), B, {
        begin: "->|<-"
      }]
    };
  }
  WGA.exports = u59;
}