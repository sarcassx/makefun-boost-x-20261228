# Boosting make.fun's newest posts on X

![make.fun](https://make.fun/badge/boost-x-daily-20261228-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261228-2000/sarcassx/makefun-boost-x-20261228/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261228-2000/sarcassx/makefun-boost-x-20261228/reward.svg)

This repository is an entry for the
[make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261228-2000).

`POSTS.json` names four public posts on X. Each one quotes a different recent
post from make.fun's own account, carries a link back to the bounty page, and
was liked at the source before submission. The entry scores on the likes,
reposts and quotes those four posts gain after they are entered.

`main.ts` is the whole program: it reads `POSTS.json`, checks that it names
between one and four X status URLs from a single account, removes any post
named twice, and writes the normalised list to `/output/POSTS.json`. It uses
only the Node.js standard library and produces identical bytes on every run.

Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
