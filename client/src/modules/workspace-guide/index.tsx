import {Link} from "wouter";

import "./workspace-guide.css";

export function DocumentationLibraryScreen() {
  return (
    <article className="workspace-guide" lang="en">
      <h1>Getting started with SOVA</h1>
      <h2>Choose the requirements</h2>
      <p>Open <Link href="/">New analysis</Link> and add an issue key such as <code>SOVA-1</code>.
        To include every issue in the sample project, enter <code>project:demo</code>.
        The search menu lists the projects available in your workspace.</p>
      <h2>Add supporting evidence</h2>
      <p>Add an HTTPS documentation link and select the issue it supports.
        Use a page the SOVA server can read. An analysis can also run from the issue description alone.</p>
      <h2>Choose the output</h2>
      <p>Select a requirements review, test cases, or both. Choose a review profile and the response language.
        Both model pools send requests through OpenRouter. Start the analysis to follow its progress.</p>
      <h2>Read the result</h2>
      <p>Open a completed run from <Link href="/history">History</Link>.
        Review findings alongside the evidence that supports them. Generated cases are also available in
        the <Link href="/test-cases">test case library</Link>.</p>
    </article>
  );
}

export function KnowledgeBaseScreen() {
  return (
    <article className="workspace-guide" lang="en">
      <h1>Reviewing requirements and test cases</h1>
      <h2>Start with a testable requirement</h2>
      <p>The sample issue asks for a checklist export in UTF-8 CSV. It specifies the columns, the empty-project
        behavior, and the permission required to export. These details give a reviewer observable outcomes to check.</p>
      <h2>Read findings against the source</h2>
      <p>Open a finding and follow its evidence link. Check whether the requirement answers the question,
        contradicts another source, or needs clarification from the project owner.</p>
      <h2>Check the coverage</h2>
      <p>For a checklist export, check a populated project, an empty project, and a member without read access.
        Compare the expected file or access decision with the source requirement for each case.</p>
      <h2>Share the result</h2>
      <p>Download the review report from a completed analysis. When workspace publication is enabled for a run,
        its result links open the exported test cases or documentation.</p>
    </article>
  );
}
