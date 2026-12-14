# boss-line-generator

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/ttksdhz/boss-line-generator/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/ttksdhz/boss-line-generator/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

An entry for the make.fun bounty [One Line to Your Boss You'd Never Send](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70): one line, at most 200 characters, that you would say to your boss if there were no consequences.

## How it works

`generator.js` is a seeded, deterministic generator. It draws an opener
(`Just realized …`, `Funny story: …`) and one boss mishap (a mis-sent file,
a stolen idea, a 2am reply-all) from a small word bank using mulberry32, and
joins them into a single grammatical line. Every line it produces is one
line of at most 200 characters. `node generator.js --batch 8` prints a batch
of candidates; `node generator.js --seed <n>` prints one seed's line.

`main.ts` is the entrypoint: it generates the line for the fixed seed,
checks it byte for byte against `submission.txt`, writes it to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR`), and prints it.

## The submitted line

Seed 7, 138 characters:

> Just realized the "weekly report" I sent to the client is actually a PDF of my Netflix watchlist. Hope they like true crime documentaries.

## More lines the generator can produce

Seed 1 (137 characters):

> Funny story: the "weekly report" I sent to the client is actually a PDF of my Netflix watchlist. Hope they like true crime documentaries.

Seed 2 (148 characters):

> Funny story: the promotion case I built for myself is actually a slideshow of your nephew’s internship photos. He does great work. I checked. Twice.

Seed 5 (137 characters):

> Funny story: the status update I just posted is actually a draft I wrote in my sleep at 3am. The typos are load-bearing. Do not fix them.

Seed 8 (151 characters):

> Just realized the idea I pitched in the meeting is actually the one you presented back to me last week. Glad we agree it was brilliant the second time.

## Run it

```sh
node --check generator.js
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
