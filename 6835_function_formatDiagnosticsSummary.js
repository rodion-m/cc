static formatDiagnosticsSummary(A) {
    return A.map(B => {
      let Q = B.uri.split("/").pop() || B.uri;
      let Z = B.diagnostics.map(G => {
        return `  ${jw.getSeveritySymbol(G.severity)} [Line ${G.range.start.line + 1}:${G.range.start.character + 1}] ${G.message}${G.code ? ` [${G.code}]` : ""}${G.source ? ` (${G.source})` : ""}`;
      }).join(`
`);
      return `${Q}:
${Z}`;
    }).join(`

`);
  }