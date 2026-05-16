# Contributing to GitHub AI Analyzer

Thank you for your interest in contributing! 🎉

## How to Contribute

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Run tests**: `npm test`
5. **Commit your changes**: `git commit -m 'Add amazing feature'`
6. **Push to the branch**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/github-ai-analyzer.git
cd github-ai-analyzer

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your tokens

# Run in development mode
npm run dev
```

## Code Style

- Use TypeScript for all new code
- Follow existing code formatting (Prettier)
- Add JSDoc comments for public APIs
- Write tests for new features

## Testing

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage
```

## Pull Request Guidelines

- Keep PRs focused on a single feature/fix
- Update documentation if needed
- Add tests for new functionality
- Ensure all tests pass
- Follow the existing code style

## Reporting Bugs

Open an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node version, etc.)

## Feature Requests

We welcome feature requests! Please:
- Check if it's already requested
- Describe the use case
- Explain why it would be useful

## Questions?

Feel free to open an issue for any questions!

---

**Built with AI assistance from Claude Code, Cursor, and Xiaomi MiMo**
