# One-Star Review, Written by the Cat — one-line entry

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/syarifuddin14okt-svg/make-fun-one-star-review-cat-01/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/syarifuddin14okt-svg/make-fun-one-star-review-cat-01/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A program that writes one short one-star review, in the voice of a house
cat, of its owner's work-from-home setup, to `/output/entry.txt`, for
make.fun's "One-Star Review, Written by the Cat" bounty
(u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91, $2, 8 paid
places).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the review as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness. Before
writing it enforces the bounty gate itself (1–130 characters, one
non-blank line) and fails loudly instead of shipping an invalid entry. The
review is 127 characters (UTF-8, 1–130 allowed), a single line of 25 words —
the cat complains its owner bought a standing desk and then sat in the
cat's chair all day on video calls, while the cat answered his emails, and
the owner called it teamwork.

License: MIT (see LICENSE).
