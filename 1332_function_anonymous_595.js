(Z58, o7A) => {
  function r49(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function o49(...A) {
    return A.map(Q => r49(Q)).join("");
  }
  function t49(A) {
    let B = {};
    let Q = {
      begin: /\$\{/,
      end: /\}/,
      contains: ["self", {
        begin: /:-/,
        contains: [B]
      }]
    };
    Object.assign(B, {
      className: "variable",
      variants: [{
        begin: o49(/\$[\w\d#@][\w\d_]*/, "(?![\\w\\d])(?![$])")
      }, Q]
    });
    let Z = {
      className: "subst",
      begin: /\$\(/,
      end: /\)/,
      contains: [A.BACKSLASH_ESCAPE]
    };
    let G = {
      begin: /<<-?\s*(?=\w+)/,
      starts: {
        contains: [A.END_SAME_AS_BEGIN({
          begin: /(\w+)/,
          end: /(\w+)/,
          className: "string"
        })]
      }
    };
    let Y = {
      className: "string",
      begin: /"/,
      end: /"/,
      contains: [A.BACKSLASH_ESCAPE, B, Z]
    };
    Z.contains.push(Y);
    let I = {
      className: "",
      begin: /\\"/
    };
    let W = {
      className: "string",
      begin: /'/,
      end: /'/
    };
    let J = {
      begin: /\$\(\(/,
      end: /\)\)/,
      contains: [{
        begin: /\d+#[0-9a-f]+/,
        className: "number"
      }, A.NUMBER_MODE, B]
    };
    let X = ["fish", "bash", "zsh", "sh", "csh", "ksh", "tcsh", "dash", "scsh"];
    let F = A.SHEBANG({
      binary: `(${X.join("|")})`,
      relevance: 10
    });
    let V = {
      className: "function",
      begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
      returnBegin: true,
      contains: [A.inherit(A.TITLE_MODE, {
        begin: /\w[\w\d_]*/
      })],
      relevance: 0
    };
    return {
      name: "Bash",
      aliases: ["sh", "zsh"],
      keywords: {
        $pattern: /\b[a-z._-]+\b/,
        keyword: "if then else elif fi for while in do done case esac function",
        literal: "true false",
        built_in: "break cd continue eval exec exit export getopts hash pwd readonly return shift test times trap umask unset alias bind builtin caller command declare echo enable help let local logout mapfile printf read readarray source type typeset ulimit unalias set shopt autoload bg bindkey bye cap chdir clone comparguments compcall compctl compdescribe compfiles compgroups compquote comptags comptry compvalues dirs disable disown echotc echoti emulate fc fg float functions getcap getln history integer jobs kill limit log noglob popd print pushd pushln rehash sched setcap setopt stat suspend ttyctl unfunction unhash unlimit unsetopt vared wait whence where which zcompile zformat zftp zle zmodload zparseopts zprof zpty zregexparse zsocket zstyle ztcp"
      },
      contains: [F, A.SHEBANG(), V, J, A.HASH_COMMENT_MODE, G, Y, I, W, B]
    };
  }
  o7A.exports = t49;
}