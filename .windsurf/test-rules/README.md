# Test Rules Registry (.windsurf)

This is a copy of the project's `test-rules` README for the hidden `.windsurf` folder.

Use this folder to record every new test you add to the repository.

Guidelines:
- Create a new markdown file for each test or add an entry to `entries.md` with the following fields: Rule name, Test path, Author, Date, Short description, Commands run (typecheck, lint), Result.
- Before merging a test, run the verify script to ensure typechecking and linting pass:

```bash
npm run verify:new-test
```

This keeps a human-readable changelog of tests and ensures we run `typecheck` and `lint` when adding tests.

Examples and a template are provided in `TEMPLATE.md`.
