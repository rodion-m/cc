(S88, ZYA) => {
  function x89(A) {
    var B = "[a-zA-Z_\\-+\\*\\/<=>&#][a-zA-Z0-9_\\-+*\\/<=>&#!]*";
    var Q = "\\|[^]*?\\|";
    var Z = "(-|\\+)?\\d+(\\.\\d+|\\/\\d+)?((d|e|f|l|s|D|E|F|L|S)(\\+|-)?\\d+)?";
    var G = {
      className: "literal",
      begin: "\\b(t{1}|nil)\\b"
    };
    var Y = {
      className: "number",
      variants: [{
        begin: Z,
        relevance: 0
      }, {
        begin: "#(b|B)[0-1]+(/[0-1]+)?"
      }, {
        begin: "#(o|O)[0-7]+(/[0-7]+)?"
      }, {
        begin: "#(x|X)[0-9a-fA-F]+(/[0-9a-fA-F]+)?"
      }, {
        begin: "#(c|C)\\(" + Z + " +" + Z,
        end: "\\)"
      }]
    };
    var I = A.inherit(A.QUOTE_STRING_MODE, {
      illegal: null
    });
    var W = A.COMMENT(";", "$", {
      relevance: 0
    });
    var J = {
      begin: "\\*",
      end: "\\*"
    };
    var X = {
      className: "symbol",
      begin: "[:&]" + B
    };
    var F = {
      begin: B,
      relevance: 0
    };
    var V = {
      begin: Q
    };
    var K = {
      begin: "\\(",
      end: "\\)",
      contains: ["self", G, I, Y, F]
    };
    var H = {
      contains: [Y, I, J, X, K, F],
      variants: [{
        begin: "['`]\\(",
        end: "\\)"
      }, {
        begin: "\\(quote ",
        end: "\\)",
        keywords: {
          name: "quote"
        }
      }, {
        begin: "'" + Q
      }]
    };
    var z = {
      variants: [{
        begin: "'" + B
      }, {
        begin: "#'" + B + "(::" + B + ")*"
      }]
    };
    var D = {
      begin: "\\(\\s*",
      end: "\\)"
    };
    var C = {
      endsWithParent: true,
      relevance: 0
    };
    D.contains = [{
      className: "name",
      variants: [{
        begin: B,
        relevance: 0
      }, {
        begin: Q
      }]
    }, C];
    C.contains = [H, z, D, G, Y, I, W, J, X, V, F];
    return {
      name: "Lisp",
      illegal: /\S/,
      contains: [Y, A.SHEBANG(), G, I, W, H, z, D, F]
    };
  }
  ZYA.exports = x89;
}