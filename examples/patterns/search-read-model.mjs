// Search projection sketch: project on write, visibility inside the
// projection, counts derived from the same query as the list.

const tokenize = (s) =>
  s.toLowerCase().split(/[^a-z0-9\u4e00-\u9fff]+/).filter(Boolean);

export class SearchIndex {
  constructor() {
    this.docs = new Map(); // id -> projection
  }

  // Called in the same operation as the source write.
  project(id, { title, tags = [], author, visibility, updatedAt }) {
    this.docs.set(id, {
      id, title, author, visibility, updatedAt,
      tokens: tokenize([title, ...tags, author].join(" ")),
    });
  }

  // Deletion/hiding removes the projection first — visibility cannot lag.
  remove(id) {
    this.docs.delete(id);
  }

  search(query, { limit = 20 } = {}) {
    const q = tokenize(query);
    if (!q.length) return { state: "empty", results: [], total: 0 };
    const hits = [...this.docs.values()]
      .filter((d) => d.visibility === "public") // private never appears
      .filter((d) => q.every((t) => d.tokens.some((tok) => tok.startsWith(t))))
      .sort((a, b) => b.updatedAt - a.updatedAt);
    return {
      state: hits.length ? "results" : "empty",
      results: hits.slice(0, limit).map(({ tokens, ...rest }) => rest),
      total: hits.length, // same query as the list: counts cannot drift
    };
  }
}
