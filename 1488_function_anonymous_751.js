(o78, WJA) => {
  function b39(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function f39(A) {
    return IJA("(", A, ")?");
  }
  function IJA(...A) {
    return A.map(Q => b39(Q)).join("");
  }
  function h39(A) {
    let B = /[a-zA-Z_][a-zA-Z0-9_]*/;
    let Q = {
      className: "number",
      variants: [A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]
    };
    return {
      name: "Tcl",
      aliases: ["tk"],
      keywords: "after append apply array auto_execok auto_import auto_load auto_mkindex auto_mkindex_old auto_qualify auto_reset bgerror binary break catch cd chan clock close concat continue dde dict encoding eof error eval exec exit expr fblocked fconfigure fcopy file fileevent filename flush for foreach format gets glob global history http if incr info interp join lappend|10 lassign|10 lindex|10 linsert|10 list llength|10 load lrange|10 lrepeat|10 lreplace|10 lreverse|10 lsearch|10 lset|10 lsort|10 mathfunc mathop memory msgcat namespace open package parray pid pkg::create pkg_mkIndex platform platform::shell proc puts pwd read refchan regexp registry regsub|10 rename return safe scan seek set socket source split string subst switch tcl_endOfWord tcl_findLibrary tcl_startOfNextWord tcl_startOfPreviousWord tcl_wordBreakAfter tcl_wordBreakBefore tcltest tclvars tell time tm trace unknown unload unset update uplevel upvar variable vwait while",
      contains: [A.COMMENT(";[ \\t]*#", "$"), A.COMMENT("^[ \\t]*#", "$"), {
        beginKeywords: "proc",
        end: "[\\{]",
        excludeEnd: true,
        contains: [{
          className: "title",
          begin: "[ \\t\\n\\r]+(::)?[a-zA-Z_]((::)?[a-zA-Z0-9_])*",
          end: "[ \\t\\n\\r]",
          endsWithParent: true,
          excludeEnd: true
        }]
      }, {
        className: "variable",
        variants: [{
          begin: IJA(/\$/, f39(/::/), B, "(::", B, ")*")
        }, {
          begin: "\\$\\{(::)?[a-zA-Z_]((::)?[a-zA-Z0-9_])*",
          end: "\\}",
          contains: [Q]
        }]
      }, {
        className: "string",
        contains: [A.BACKSLASH_ESCAPE],
        variants: [A.inherit(A.QUOTE_STRING_MODE, {
          illegal: null
        })]
      }, Q]
    };
  }
  WJA.exports = h39;
}