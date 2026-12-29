# Balanced Brackets Checker

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rendelsu/balanced-brackets-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rendelsu/balanced-brackets-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Entry for the make.fun bounty "First to pass: balanced brackets checker".

`main.ts` (plain JavaScript, Node.js 22) reads the single `/input/<id>.in`
file and writes `/output/<id>.out`: for each input line, `true` when the
line's brackets `()`, `[]` and `{}` are balanced and properly nested,
`false` otherwise, each followed by an LF.

Lines end at an LF and nowhere else. Only the six bracket characters count,
wherever they stand; every other character — quotation marks, backslashes,
angle brackets, look-alike brackets from other scripts, emoji, a
byte-order mark, NUL — is ignored entirely. An empty line, or a line with
no bracket at all, is balanced.

The scan is byte by byte with an iterative stack of expected closers, so
deep nesting (the rules allow 10,800 brackets open at once) never touches
the call stack, and multibyte UTF-8 bytes can never be mistaken for an
ASCII bracket.
