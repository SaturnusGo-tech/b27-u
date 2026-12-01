# Screens and session flow

| Route | What opens |
| --- | --- |
| `/` | Workflow editor for a new run. |
| `/?sessionId=<id>` | An existing session in the workflow editor. |
| `/history` | Recent sessions with status and a link back to the work. |
| `/analysis/<id>/review` | Requirements findings, questions, evidence, and review feedback. |
| `/test-cases` | Browse sessions with generated test cases. |
| `/analysis/<id>/test-cases` | Inspect that session's case objectives, preconditions, steps, and expected results. |
| `/documentation` | English getting-started guide in the application. |
| `/knowledge-base` | English reference for QA terms and practices. |

## Start a session

1. Add an issue key or choose a project. The default catalog includes `SOVA-1` and `project:demo`.
2. Associate documentation links with the issue they describe. Choose the analysis mode, profile, and language.
3. Inspect the draft pipeline. Before session creation, the UI checks template applicability and asks the backend to identify duplicate or overlapping work.
4. Start the run. Keep the session ID or reopen it from history.

## Follow progress

The session view combines a status request with a server-sent event stream. On reconnect it supplies the latest sequence number so the list can merge new events without repeating entries. Status polling stops when the session reaches a terminal state. A failed run can be retried. Cancel an active run from the session view.

When visual trace is enabled, a separate WebSocket carries browser frames. The viewer requests a short-lived stream URL from the backend and can fall back to its frame endpoint. Text progress continues through the event stream.

## Read and revisit results

Open a completed review to see findings by severity, inspect source evidence, answer review items with feedback, or download the PDF report. On a multi-issue run, check the selected scope before interpreting a finding. Test-case results include steps and expected outcomes. When a run has published artifacts, open **Workspace exports** from the completed workflow, review, or case page. The menu links to result issues, Markdown documents, and test-case JSON.

History loads pages with a cursor. Pins are stored in this browser and move selected entries to the top. The backend owns session records, results, revisions, and feedback. [Route definitions](../../client/src/app/router/) · [Feature implementations](../../client/src/modules/)
