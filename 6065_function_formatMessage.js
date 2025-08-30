static formatMessage(B, Q) {
    switch (B) {
      case Lw.NodeName:
        return `Bad node name '${Q.word}'`;
      case Lw.FieldName:
        return `Bad field name '${Q.word}'`;
      case Lw.CaptureName:
        return `Bad capture name @${Q.word}`;
      case Lw.PatternStructure:
        return `Bad pattern structure at offset ${Q.suffix}`;
      case Lw.Syntax:
        return `Bad syntax at offset ${Q.suffix}`;
    }
  }