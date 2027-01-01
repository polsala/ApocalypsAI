# nightly-commit-emoji-adder

Utility that adds an appropriate emoji prefix to a conventional commit message.

## Usage

```bash
# Pipe a commit message
echo "feat: add new login endpoint" | ./src/main.sh
# => 🚀 feat: add new login endpoint
```

Or provide a file containing the commit message:

```bash
./src/main.sh path/to/commit.txt
```

## Supported types and emojis

- **feat**: 🚀
- **fix**: 🐛
- **docs**: 📚
- **chore**: 🧹
- **refactor**: ♻️
- **test**: ✅
- **style**: 🎨
- **perf**: ⚡️
- **build**: 🏗️
- **ci**: 🤖

If the type is not recognized, the utility defaults to 🛠️.

## License

MIT
