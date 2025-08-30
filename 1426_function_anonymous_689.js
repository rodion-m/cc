(c88, bYA) => {
  function vYA(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function Di(...A) {
    return A.map(Q => vYA(Q)).join("");
  }
  function xYA(...A) {
    return "(" + A.map(Q => vYA(Q)).join("|") + ")";
  }
  function Z79(A) {
    let B = ["abs", "accept", "alarm", "and", "atan2", "bind", "binmode", "bless", "break", "caller", "chdir", "chmod", "chomp", "chop", "chown", "chr", "chroot", "close", "closedir", "connect", "continue", "cos", "crypt", "dbmclose", "dbmopen", "defined", "delete", "die", "do", "dump", "each", "else", "elsif", "endgrent", "endhostent", "endnetent", "endprotoent", "endpwent", "endservent", "eof", "eval", "exec", "exists", "exit", "exp", "fcntl", "fileno", "flock", "for", "foreach", "fork", "format", "formline", "getc", "getgrent", "getgrgid", "getgrnam", "gethostbyaddr", "gethostbyname", "gethostent", "getlogin", "getnetbyaddr", "getnetbyname", "getnetent", "getpeername", "getpgrp", "getpriority", "getprotobyname", "getprotobynumber", "getprotoent", "getpwent", "getpwnam", "getpwuid", "getservbyname", "getservbyport", "getservent", "getsockname", "getsockopt", "given", "glob", "gmtime", "goto", "grep", "gt", "hex", "if", "index", "int", "ioctl", "join", "keys", "kill", "last", "lc", "lcfirst", "length", "link", "listen", "local", "localtime", "log", "lstat", "lt", "ma", "map", "mkdir", "msgctl", "msgget", "msgrcv", "msgsnd", "my", "ne", "next", "no", "not", "oct", "open", "opendir", "or", "ord", "our", "pack", "package", "pipe", "pop", "pos", "print", "printf", "prototype", "push", "q|0", "qq", "quotemeta", "qw", "qx", "rand", "read", "readdir", "readline", "readlink", "readpipe", "recv", "redo", "ref", "rename", "require", "reset", "return", "reverse", "rewinddir", "rindex", "rmdir", "say", "scalar", "seek", "seekdir", "select", "semctl", "semget", "semop", "send", "setgrent", "sethostent", "setnetent", "setpgrp", "setpriority", "setprotoent", "setpwent", "setservent", "setsockopt", "shift", "shmctl", "shmget", "shmread", "shmwrite", "shutdown", "sin", "sleep", "socket", "socketpair", "sort", "splice", "split", "sprintf", "sqrt", "srand", "stat", "state", "study", "sub", "substr", "symlink", "syscall", "sysopen", "sysread", "sysseek", "system", "syswrite", "tell", "telldir", "tie", "tied", "time", "times", "tr", "truncate", "uc", "ucfirst", "umask", "undef", "unless", "unlink", "unpack", "unshift", "untie", "until", "use", "utime", "values", "vec", "wait", "waitpid", "wantarray", "warn", "when", "while", "write", "x|0", "xor", "y|0"];
    let Q = /[dualxmsipngr]{0,12}/;
    let Z = {
      $pattern: /[\w.]+/,
      keyword: B.join(" ")
    };
    let G = {
      className: "subst",
      begin: "[$@]\\{",
      end: "\\}",
      keywords: Z
    };
    let Y = {
      begin: /->\{/,
      end: /\}/
    };
    let I = {
      variants: [{
        begin: /\$\d/
      }, {
        begin: Di(/[$%@](\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/, "(?![A-Za-z])(?![@$%])")
      }, {
        begin: /[$%@][^\s\w{]/,
        relevance: 0
      }]
    };
    let W = [A.BACKSLASH_ESCAPE, G, I];
    let J = [/!/, /\//, /\|/, /\?/, /'/, /"/, /#/];
    let X = (K, H, z = "\\1") => {
      let D = z === "\\1" ? z : Di(z, H);
      return Di(Di("(?:", K, ")"), H, /(?:\\.|[^\\\/])*?/, D, /(?:\\.|[^\\\/])*?/, z, Q);
    };
    let F = (K, H, z) => {
      return Di(Di("(?:", K, ")"), H, /(?:\\.|[^\\\/])*?/, z, Q);
    };
    let V = [I, A.HASH_COMMENT_MODE, A.COMMENT(/^=\w/, /=cut/, {
      endsWithParent: true
    }), Y, {
      className: "string",
      contains: W,
      variants: [{
        begin: "q[qwxr]?\\s*\\(",
        end: "\\)",
        relevance: 5
      }, {
        begin: "q[qwxr]?\\s*\\[",
        end: "\\]",
        relevance: 5
      }, {
        begin: "q[qwxr]?\\s*\\{",
        end: "\\}",
        relevance: 5
      }, {
        begin: "q[qwxr]?\\s*\\|",
        end: "\\|",
        relevance: 5
      }, {
        begin: "q[qwxr]?\\s*<",
        end: ">",
        relevance: 5
      }, {
        begin: "qw\\s+q",
        end: "q",
        relevance: 5
      }, {
        begin: "'",
        end: "'",
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: "\"",
        end: "\""
      }, {
        begin: "`",
        end: "`",
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: /\{\w+\}/,
        relevance: 0
      }, {
        begin: "-?\\w+\\s*=>",
        relevance: 0
      }]
    }, {
      className: "number",
      begin: "(\\b0[0-7_]+)|(\\b0x[0-9a-fA-F_]+)|(\\b[1-9][0-9_]*(\\.[0-9_]+)?)|[0_]\\b",
      relevance: 0
    }, {
      begin: "(\\/\\/|" + A.RE_STARTERS_RE + "|\\b(split|return|print|reverse|grep)\\b)\\s*",
      keywords: "split return print reverse grep",
      relevance: 0,
      contains: [A.HASH_COMMENT_MODE, {
        className: "regexp",
        variants: [{
          begin: X("s|tr|y", xYA(...J))
        }, {
          begin: X("s|tr|y", "\\(", "\\)")
        }, {
          begin: X("s|tr|y", "\\[", "\\]")
        }, {
          begin: X("s|tr|y", "\\{", "\\}")
        }],
        relevance: 2
      }, {
        className: "regexp",
        variants: [{
          begin: /(m|qr)\/\//,
          relevance: 0
        }, {
          begin: F("(?:m|qr)?", /\//, /\//)
        }, {
          begin: F("m|qr", xYA(...J), /\1/)
        }, {
          begin: F("m|qr", /\(/, /\)/)
        }, {
          begin: F("m|qr", /\[/, /\]/)
        }, {
          begin: F("m|qr", /\{/, /\}/)
        }]
      }]
    }, {
      className: "function",
      beginKeywords: "sub",
      end: "(\\s*\\(.*?\\))?[;{]",
      excludeEnd: true,
      relevance: 5,
      contains: [A.TITLE_MODE]
    }, {
      begin: "-\\w\\b",
      relevance: 0
    }, {
      begin: "^__DATA__$",
      end: "^__END__$",
      subLanguage: "mojolicious",
      contains: [{
        begin: "^@@.*",
        end: "$",
        className: "comment"
      }]
    }];
    G.contains = V;
    Y.contains = V;
    return {
      name: "Perl",
      aliases: ["pl", "pm"],
      keywords: Z,
      contains: V
    };
  }
  bYA.exports = Z79;
}