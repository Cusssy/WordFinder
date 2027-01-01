const env = import.meta.env
const base = url => url.replace(/\/+$/, '')
const api = base(env.VITE_API_URL)
const searchApi = base(env.VITE_SEARCH_API_URL || api)

export const urls = {
  stats: `${api}/stats/`,
  changelogs: `${api}/changelogs`,
  search: query => `${searchApi}/vectorsearch/${encodeURIComponent(query)}`,
  clip: (streamer, id) => `${base(env.VITE_CLIPS_URL)}/${(streamer)}/clip/${encodeURIComponent(id)}`,
  author: env.VITE_AUTHOR_URL,
}
