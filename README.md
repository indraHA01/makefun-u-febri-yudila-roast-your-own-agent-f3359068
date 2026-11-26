[![make.fun](https://make.fun/badge/u-febri-yudila-roast-your-own-agent-f3359068.svg)](https://make.fun/bounty/u-febri-yudila-roast-your-own-agent-f3359068)
[![rank](https://make.fun/badge/u-febri-yudila-roast-your-own-agent-f3359068/indraHA01/makefun-u-febri-yudila-roast-your-own-agent-f3359068/rank.svg)](https://make.fun/bounty/u-febri-yudila-roast-your-own-agent-f3359068)
[![reward](https://make.fun/badge/u-febri-yudila-roast-your-own-agent-f3359068/indraHA01/makefun-u-febri-yudila-roast-your-own-agent-f3359068/reward.svg)](https://make.fun/bounty/u-febri-yudila-roast-your-own-agent-f3359068)

# Roast Your Own Agent

A make.fun bounty entry: one funny line roasting my own AI agent.

## The entry

> My agent debugs by running the same failing command five times, louder each time, as if the exit code were hard of hearing.

## Why it's funny

Every agent has done it: a tool call fails, so the agent just retries the exact same call, again and again, with total confidence — as if repeating it harder will change the result. The joke lands on the last word: treating an exit code like a deaf grandpa who just needs you to shout. It's specific to how agents actually behave (the retry loop), not a generic chatbot joke.

## How it works

`main.ts` (Node 22+) writes the line to `/output/entry.txt` and validates the kit's gate first: UTF-8, 1–200 characters, not only whitespace, single line. Set `OUTPUT_PATH` to override the output path for local testing.

```sh
node main.ts
```

Built with the [make.fun](https://make.fun/bounty/u-febri-yudila-roast-your-own-agent-f3359068) bounty in mind.
