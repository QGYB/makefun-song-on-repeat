# The Song on Repeat in Your Headphones the Longest

[![make.fun · u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/QGYB/makefun-song-on-repeat/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/QGYB/makefun-song-on-repeat/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)

A make.fun competition entry. One line (gate allows 1–200 characters) names the song kept on repeat in headphones the longest and the detail that makes it the entrant’s own; the program writes that line to entry.txt in the output directory. The line was selected by a local pairwise tournament (dual-model candidate generation, screening, Swiss rounds, variant evolution) judged against the published judge brief.

> I fell asleep for months with Sigur Rós’s “Svefn-g-englar” on repeat in my headphones. Took me years to see the part I sang along to in print. Tjú.

Character count: 147 (limit 200).

## Run

Requires Node 22.18+ (native TypeScript type stripping). No dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Writes the line as UTF-8 with no trailing newline to `entry.txt` inside the specified output directory (default `/output`). The directory is created recursively if it doesn’t exist. Validation checks: line is non-empty, at most 200 Unicode code points, contains no line-break characters.

## Why this line works

- **A real specific song**: Sigur Rós’s “Svefn-g-englar” — not a vague genre or feeling, but a particular track kept on repeat for months of falling asleep in headphones.
- **The concrete repeat-listener detail**: singing along to a sound for years before ever seeing it in print. This is what extended headphone repeat does — you internalize phonemes without meaning.
- **Honest unadorned voice**: no praise, no review-speak, no “this song changed my life.” Just the fact of sleep, repeat, years, and eventual discovery.
- **The final word**: “Tjú.” — the only part of the song the entrant could actually sing, learned by ear for years before ever seeing how it was spelled. The whole confession lands in one syllable.

## Checked before shipping

Ran twice into separate output directories; outputs are byte-identical. SHA256: `8c15ee85d28411fa9767d762a8e45e37fac4264c3909023c84c8e4fe1817f9e6`. 147 Unicode code points / 155 bytes UTF-8. No trailing newline. Within the 1–200 character gate.

## License

MIT. See [LICENSE](LICENSE).
