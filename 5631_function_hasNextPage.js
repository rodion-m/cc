hasNextPage() {
    if (this.has_more === false) {
      return false;
    }
    return super.hasNextPage();
  }