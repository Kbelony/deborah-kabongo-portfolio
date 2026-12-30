# Adding reels

News is a copy of the reels on instagram.com/debsdebs_k_k. The home page shows
the first 3 of `src/data/news.ts`; `/news` shows all of them.

1. Open https://www.instagram.com/debsdebs_k_k/reels/ (signed out is enough).
   The newest reels come first; note the codes missing from `src/data/news.ts`.
   To see older ones, close the "See more posts" pop-up and keep scrolling.
2. `python3 scripts/add-reels.py CODE [CODE...]`
3. `npm run build`, commit, push to `main`. Vercel deploys production.
