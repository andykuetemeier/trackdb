# Repository agent instructions

[Deutsch](AGENTS.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.1 | 2026-11-30 | English (en), authoritative |

## 1. Project Identity

trackdb is a community-maintained directory of RC racing tracks. The domain is `trackdb.org`, the ChatGPT project is `trackdb.org`, the Google Drive directory is `Projects/trackdb.org/`, and the Firebase project is `trackdb-app`. [GitHub repository](https://github.com/andykuetemeier/trackdb)

## 2. Project Governance

The project owner retains authority over product decisions, requirements, architecture, implementation approval, acceptance, merge, and production deployment. Obtain explicit owner approval for fundamental product, design, or architecture decisions. Distinguish established facts, assumptions, recommendations, proposals, and approved decisions. Only accepted decisions constitute binding project requirements. [Project organization](docs/governance/project-organization.md)

## 3. Information Hierarchy

Apply this order:

1. Explicit decisions by the project owner.
2. Approved project specifications.
3. Accepted Architecture Decision Records.
4. GitHub Issues.
5. Existing implementation.
6. Research and working documents.
7. Previous conversations.
8. AI-generated assumptions and recommendations.

Identify substantive conflicts and ask for clarification. [Decision management](docs/decisions/README.md)

## 4. Project Documentation

Consult relevant approved documentation and decisions before substantial work. GitHub is the authoritative source for approved technical documentation and application code. Use Google Drive for research, drafts, working documents, design assets, and supplementary materials. Keep documentation consistent with implementation and maintain one authoritative specification per subject. Record significant architecture decisions as ADRs and link decisions, requirements, issues, and implementation. [Documentation index](docs/README.md)

## 5. Language Policy

English is the default and authoritative documentation language. German is the second supported language. Both are supported for project communication, application interfaces, project documentation, and application documentation.

Use English exclusively for source code, code comments, GitHub Issues, Milestones, Pull Requests, Labels and Discussions, commit messages, branch names, release notes, and changelogs. Keep translated documents beside the English originals, use ISO 639-1 language suffixes for translations, add reciprocal links, and update both versions together. Leave English filenames unsuffixed. [Language policy](docs/governance/language-policy.md)

## 6. Development Workflow

Proceed through idea, conceptual development, research where needed, specification, project owner approval, GitHub documentation, issue creation or update, implementation, testing and review, project owner acceptance, merge, deployment approval, and deployment. Obtain approval before implementing a new feature and explicit approval before deploying to production. [Project instructions](docs/governance/project-instructions.md)

## 7. Technical Baseline

The committed application uses HTML, CSS, browser JavaScript modules, Firebase Hosting, Firebase Authentication, Cloud Firestore, and Google Maps. Firebase Hosting serves `public/` directly. The repository has no frontend build step. This implementation is the current baseline. The permanent architecture remains open. Obtain approval before introducing frameworks, build systems, or additional infrastructure. [Technical guide](docs/development/technical-guide.md)

## 8. User Interface and Accessibility

Follow Material Design 3 and approved design specifications. Preserve and improve semantic HTML, keyboard navigation, focus management, accessible forms and status messages, screen reader compatibility, responsive layouts, and color contrast. Verify before claiming full accessibility or design compliance. [Design guidelines](docs/design/guidelines.md)

## 9. Internationalization

English is the default application language. German is the second supported application language. Support future additional languages and follow the approved localization architecture once established. [Language policy](docs/governance/language-policy.md)

## 10. Local Development

Use the Firebase Emulator Suite with the `demo-trackdb-dev` project for local development. Install locked dependencies and start the development environment from the repository root.

```sh
npm ci
firebase emulators:start --only auth,firestore,hosting --project demo-trackdb-dev
```

Run Firestore rules tests from the repository root. This script starts its own Firestore emulator using `demo-trackdb-rules`. Free port 8080 first or use the alternate-port instructions in the guide.

```sh
npm run test:rules
```

Use local emulators in place of production infrastructure. [Technical guide](docs/development/technical-guide.md)

## 11. Security and Privacy

Enforce authorization through backend security controls. Client-side permission checks support the interface and cannot serve as the sole enforcement. Protect personal information, credentials, and private application data. Keep passwords, private credentials, service account keys, access tokens, unrestricted API keys, and private environment configuration out of Git. Preserve existing security controls unless an approved change requires modification. Evaluate the security and privacy effects of authentication, authorization, data collection, and external integrations.

## 12. Testing and Verification

Test relevant changes before requesting acceptance. Where applicable, verify existing and new functionality, authentication, authorization, Firestore security rules, input validation, error handling, accessibility, responsive behavior, localization, and performance. Add or update automated tests when appropriate. Report actual results, failures, and pending verification. Report a test as passed only if it ran and passed.

## 13. Git and Repository Management

Preserve existing changes and unrelated work. Use descriptive English branch names and commit messages. Keep changes focused and traceable, associate development work with relevant GitHub Issues, and use Pull Requests for review and acceptance. Update affected documentation alongside implementation. Obtain explicit authorization before destructive Git operations, rewriting shared history, or removing existing resources. [Contribution guide](CONTRIBUTING.md)

## 14. Production Infrastructure

The production Firebase project is `trackdb-app` and the production domain is `trackdb.org`. Production infrastructure modifications and deployments require explicit authorization. Before an authorized deployment, verify the approved source revision, tests, security, privacy, costs, and rollback procedures. Verify the actual production state after deployment.

## 15. Licensing

Application source code is `AGPL-3.0-only`. The racing track database, documentation, editorial content, and original graphics and icons are `CC-BY-NC-SA-4.0`. All rights are reserved for the project name and logo. Preserve third-party license notices and attribution requirements. [Licensing policy](docs/product/licensing.md)

## 16. AI Collaboration and Reporting

Use existing project information before asking for details already provided. Base requirements, research results, implementation details, and reports of completed actions on available evidence. Verify external operations before reporting success. Report changes, affected files, relevant GitHub Issues, tests, documentation updates, limitations, and decisions requiring approval. Keep project knowledge in persistent GitHub documentation so it remains accessible independently of individual conversations. [Project instructions](docs/governance/project-instructions.md)

## 17. Conversation archiving

Follow the approved [conversation archiving policy](docs/governance/project-instructions.md#conversation-archiving) (DEC-0021). Archive project conversations in `Projects/trackdb.org/Conversations/` in Google Drive where access permits; verify writes and disclose incomplete histories or failed synchronization. Do not substitute archives for approved GitHub documentation.
