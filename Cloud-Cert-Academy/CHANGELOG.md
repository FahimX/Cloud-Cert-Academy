# Changelog

## Production readiness v2

- Fixed AWS/Azure unseen-only exam question generation by moving progress access out of a non-component helper.
- Made timer expiration grade the latest answer/flag state and guard exam completion against duplicate submission.
- Fixed practice filter shuffling, study-plan duration selection, and flashcard pointer/keyboard interaction.
- Added validated progress import, legacy defaults/recovery backup, and visible localStorage failure warnings without silently overwriting unreadable data.
- Added route-level lazy loading and deferred detailed dashboard question/domain data to reduce the landing-route JavaScript payload.
- Improved control names, focus indicators, touch target sizes, navigation semantics and empty/loading/error states.
- Added React Testing Library regressions, TypeScript check, CI workflow, dependency audit and Dependabot configuration.
- Updated setup, privacy, security, deployment, performance and known-limitation documentation.

Certification content itself was not expanded or replaced.
