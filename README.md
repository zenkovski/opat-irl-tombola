# Fair raffle for a Halloween party

[![verify](https://github.com/zenkovski/opat-irl-tombola/actions/workflows/verify.yml/badge.svg)](https://github.com/zenkovski/opat-irl-tombola/actions/workflows/verify.yml)

A friend had a party with a raffle on 30 October 2026. I made the draw. The code is public for one reason: anyone can check that nobody picked the winners. [Česky](README.cs.md)

**Status: finished.** 65 tickets were drawn and 21 prizes were won. All 65 draws can be recomputed.

## Check it yourself
You need Node.js 18 or newer.
```
node overit.js               # the list from the party website
node overit.js zaznam.json   # the copy saved in this repo
```
The script downloads each random number straight from its public source and computes every ticket and prize again. GitHub does the same on every change here.

## How it works
1. **The randomness is not ours.** It comes from [drand](https://drand.love), a public source that gives a new number every 3 seconds. The League of Entropy runs it (Cloudflare, EPFL, Protocol Labs and others).
2. **You cannot wait for a good number.** The draw uses a number that comes out only after the button is pressed (`latest round + 2`).
3. **Ticket.** There were 500 tickets, 1 to 500. Tickets already drawn are out:
   `ticket = tickets_in_play[ SHA-256(randomness + ":" + draw_number) mod count ]`
4. **30 seconds to answer.** If the owner does not come, the ticket is skipped.
5. **Prize.** It uses a new random number. Every remaining piece has the same chance, so a prize with more pieces comes up more often:
   `prize = pieces[ SHA-256(new_randomness + ":cena:" + draw_number) mod pieces_left ]`

## Good to know
- The rules changed the day before the party: 500 tickets instead of 300, and equal chances for each piece instead of each kind of prize. This repo showed the old rules until 25 December 2026, so the check wrongly reported errors for some prizes. The website had the right rules during the party.
- The list was reset six times before the first draw. The times are in `zaznam.json` under `resets`. It was never reset after that.
- Two draws are from 6 November, after the party. Nobody answered, so nothing was won.
- What the check cannot show: whether the owner of a skipped ticket was in the room. People at the party saw that.

## Files
| File | What it is |
|---|---|
| `losovani-core.js` | the whole calculation. The website and the check use the same rules. The check here also tests the order of the draws |
| `api/draw.js` | the server part as it ran at the party. It needs other files of the website, so it does not run alone |
| `losy.json` | the order of the 500 tickets |
| `zaznam.json` | the record of all draws |
| `overit.js` | the check |

The comments in the code are in Czech. MIT licence.
