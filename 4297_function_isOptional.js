isOptional() {
    return this.safeParse(undefined).success;
  }