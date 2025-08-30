() => {
    if (Ao1 === undefined) {
      Ao1 = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
    }
    return Ao1;
  }