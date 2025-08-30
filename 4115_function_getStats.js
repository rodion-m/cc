getStats() {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.keys())
    };
  }