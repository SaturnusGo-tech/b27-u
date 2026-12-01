# Manual QA

Run `npm run check` and `npm run build` before a browser smoke test. Use a configured backend with a migrated database. A full generation test requires the backend's model credentials.

| Exercise | Expected observation |
| --- | --- |
| Open the workspace | The application shell renders and the workspace profile loads. |
| Enter `SOVA-1`, choose a profile, and preview | The pipeline reflects the chosen source and artifacts. |
| Start a requirements review | A session ID appears and progress updates as the backend works. |
| Refresh the running session | The same session reopens. Existing progress remains readable. |
| Disconnect briefly and reconnect | The event stream resumes and repeated sequence numbers do not duplicate entries. |
| Open a completed result | Review findings, severity, source evidence, and the PDF are available when produced. |
| Rate a finding and reload | The saved feedback is fetched for the same session and item. |
| Open a session that generated cases without publication | The session's test-case view still shows its generated cases. |
| View the documentation and knowledge base | The getting-started guide and QA reference render in English. |
| Pin a history entry and return | The same browser retains its pin. |
| Open a review URL directly after a fresh page load | The static host serves the app, and the client loads the named session. |

For a stalled run, inspect the session state and diagnostics in the backend. If the session updates through the API but the browser shows no progress, check the proxy's event-stream handling. If the client reports a response-schema error, compare the deployed frontend and backend revisions.
