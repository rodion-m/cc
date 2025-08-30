async getNextPage() {
    let A = this.nextPageRequestOptions();
    if (!A) {
      throw new LQ("No next page expected; please check `.hasNextPage()` before calling `.getNextPage()`.");
    }
    return await kA(this, UT1, "f").requestAPIList(this.constructor, A);
  }