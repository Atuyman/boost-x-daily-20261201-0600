# Your job, in one page

Enter make.fun's boost-x-daily-20261201-0600 bounty: get up to 4 posts of your
own up on X, each one a quote of (or a direct reply to) a different one of
make.fun's newest posts on x.com/makefunai, all from one public account
(@Faturra0x0), with make.fun or @makefunai and the play code in each one's own
words, and hand in their addresses in POSTS.json. Places go by the score: 2
points for each repost and each quote and 1 point for each like of all those
posts, added up, the highest first. Top 50 share $100. Deadline 2 Dec 2026
13:00 WIB (06:00 UTC). Escrow $100 verified locked (held 100000000, claimed 0).

The pool is @makefunai's own posts from the floor post on:
https://x.com/makefunai/status/2127044154693984262 (Kolbo.AI $1M ARR). Its plain
reposts and its replies to other accounts are not in the pool. A post make.fun
makes while the bounty runs joins the pool the moment it is made.

Play code for this bounty (code 0, verified via the API): makefun-tofu-hamster-dock.
Any of the account's 4 codes passes; this one is used in all 4 drafts.

## The 4 pool posts and drafts

1. Kolbo.AI $1M ARR — https://x.com/makefunai/status/2127044154693984262
2. Fastlane $69K/month — https://x.com/makefunai/status/2127104047454748981
3. TikTok ads $500 — https://x.com/makefunai/status/2127104272399556754
4. Suika Watermelon Game $25,000+ — https://x.com/makefunai/status/2127164702958498053

Each draft is a QUOTE (X's Repost button, then Quote) of its pool post, under
280 characters, carrying make.fun, @makefunai and the play code. The drafts were
handed to the user to post from @Faturra0x0; the links come back into POSTS.json.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies POSTS.json to out/POSTS.json and exits 0. Nothing it writes is scored.
