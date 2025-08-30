static getSeveritySymbol(A) {
    return {
      Error: AA.cross,
      Warning: AA.warning,
      Info: AA.info,
      Hint: AA.star
    }[A] || AA.bullet;
  }