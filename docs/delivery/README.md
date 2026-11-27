# SKWAD delivery CI

Start a delivery from **Actions → skraft-deliver → Run workflow** and enter one story issue number. The workflow uses the existing Copilot CLI host, installs the repository's .NET 10 and Node 22 toolchains, and runs the commands declared in `skraft-deliver-config.json`.

The backend uses Reqnroll with xUnit: Gherkin scenarios live in `src/backend/tests/Skwad.UnitTests/Features/`, and their step definitions in `src/backend/tests/Skwad.UnitTests/Steps/`. `dotnet test` runs them alongside the existing backend tests.

The web component uses Cucumber.js: Gherkin scenarios live in `src/web/tests/unit/features/`, and their TypeScript step definitions in `src/web/tests/unit/steps/`. Run them with `npm test` from `src/web`.

No scenarios exist yet; each delivery adds scenarios and bindings for its acceptance criteria. These runners do not validate visual layout; visual criteria require browser tests.

When a run asks for a decision, reply on its issue or draft PR using `/skraft-answer delivery <answer>`. Prefix design replies with `/skraft-answer design <answer>`; the prefix routes a reply to exactly one workflow. The design journal key is reused as `SKRAFT_DELIVER_JOURNAL_KEY`, so no new secret is required; rotate `SKRAFT_DESIGN_JOURNAL_KEY` to rotate both journals.
