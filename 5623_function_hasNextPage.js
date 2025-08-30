hasNextPage() {
    if (!this.getPaginatedItems().length) {
      return false;
    }
    return this.nextPageRequestOptions() != null;
  }