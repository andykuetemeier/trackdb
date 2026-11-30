# Project instructions

[Deutsch](project-instructions.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.2 | 2026-11-30 | English (en), authoritative |

## Collaboration

Distinguish established facts, assumptions, recommendations, proposals, and approved decisions. Use project information already available and verify external operations before reporting success. Consult the [information hierarchy](project-organization.md#information-hierarchy), [decision register](../decisions/decision-register.md), and relevant approved documentation. Ask the project owner to resolve substantive conflicts.

## Development workflow

1. Idea.
2. Conceptual development.
3. Research, where necessary.
4. Specification.
5. Approval by the project owner.
6. Documentation in GitHub.
7. Creation or update of GitHub Issues.
8. Implementation.
9. Testing and review.
10. Acceptance by the project owner.
11. Merge.
12. Deployment approval.
13. Deployment.

New features require approval before implementation. Production deployments require explicit approval. Report changes, affected files, relevant issues, tests actually run and their results, documentation updates, limitations, and decisions requiring approval.

## ChatGPT project chats

| Approved chat title | Subject |
| --- | --- |
| 00 · Project Management | Project management |
| 01 · Product Vision | Product vision |
| 02 · Brand Identity | Brand identity |
| 03 · Licensing | Licensing |
| 04 · Requirements | Requirements |
| 05 · Data Model | Data model |
| 06 · Architecture | Architecture |
| 07 · UI/UX Design | UI/UX design |
| 08 · Infrastructure | Infrastructure |
| 09 · Integrations | Integrations |
| 10 · Security & Privacy | Security and privacy |
| 11 · Internationalization | Internationalization |
| 12 · GitHub Issues | GitHub Issues |
| 13 · Documentation | Documentation |
| 14 · Social Network | Social network |

Use separate research chats for substantial research and separate Codex chats for implementation. Transfer approved results into persistent GitHub documentation. [Repository agent instructions](../../AGENTS.md)

## Conversation archiving

All existing and future conversations within the ChatGPT project trackdb.org must be archived as native Google Docs in Google Drive.

- Storage directory: `Projects/trackdb.org/Conversations/`.
- Maintain one native Google Doc per conversation, using the conversation title as the basis for the document name.
- Keep existing exports and prior archive versions as source material in the `Quellen/` subfolder.
- Preserve original language and wording, chronological order, timestamps where available, decisions, approvals, code blocks, tables and relevant references.
- Append new content during ongoing project work without duplicates or loss of previously archived content.
- Verify successful storage operations and explicitly identify incomplete histories or failed synchronization attempts.
- Keep recovered excerpts traceable to their source. Label editorial evidence separately and never reconstruct missing messages as original conversation content.

Conversation archives are supplementary materials and do not replace approved GitHub documentation. See DEC-0021 in the [decision register](../decisions/decision-register.md).
