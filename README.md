[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/wantakimax6/planet-earth-v2-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/wantakimax6/planet-earth-v2-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

# Planet Earth v2.0 Patch Notes

Entry for the make.fun bounty [Planet Earth v2.0 Patch Notes](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c).

## The patch note

> Fixed: hotel showers now ship with exactly two temperatures: scalding and freezing. The middle setting was investigated and found to be a myth.

143 characters, two sentences, one line, plain ASCII. A dry changelog line: a hotel shower ships with exactly two temperatures, and the middle setting — the one every guest actually wants — was investigated and found to be a myth. A specific, true, mildly annoying fact about the world, recast as a software change, with a straight engineer's face.

Uniqueness was checked against all published entry texts for this bounty with full paging (212 submissions listed, 167 artifact texts readable, 0 duplicates among them): no exact match, and no other entry mentions hotel showers, shower temperature, or a "middle setting". Themes already crowded in the field — Mondays, socks in the dryer, the Moon drifting 3.8 cm/year, mosquitoes, gravity, rain and umbrellas, printers, sleep, seasons, ice caps, tectonic plates, elevators — were deliberately avoided. Note: 45 submissions were still in preparing/running/submitting status when checked, so their texts were not yet readable.

## How it works

`main.ts` (Node 22+, standard library only) holds the patch note as a constant, validates it first — 1–180 characters, a single line, non-blank, plain ASCII (so bytes equal characters), opens with a changelog verb, exactly two sentences, no double spaces — then writes exactly that text to `entry.txt` in the output directory, UTF-8, with no trailing newline.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR=/output` (or `/output` by default). Nothing depends on the working directory — the script locates itself via `import.meta.url` — so it works from any directory.

## License

MIT. See [LICENSE](LICENSE).
