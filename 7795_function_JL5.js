A => {
  return {
    type: "web_search_20250305",
    name: "web_search",
    allowed_domains: A.allowed_domains,
    blocked_domains: A.blocked_domains,
    max_uses: 8
  };
}