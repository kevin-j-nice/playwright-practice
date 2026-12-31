// Write a per-test summary table to the GitHub Actions job summary.
//
// GitHub does not render Playwright's HTML report inline in the
// Actions UI (it is only downloadable as an artifact), so this reads
// the JUnit results and lists every test on the run's Summary page.
// Locally (no GITHUB_STEP_SUMMARY) it just prints the markdown.

import { appendFileSync, existsSync, readFileSync } from 'node:fs';

const junitPath = 'test-results/junit.xml';

function decode(text) {
  return text
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

function escapeCell(text) {
  return decode(text).replaceAll('|', '\\|');
}

let markdown;
if (!existsSync(junitPath)) {
  markdown = '## Playwright tests\n\nNo JUnit results found.\n';
} else {
  const xml = readFileSync(junitPath, 'utf8');
  const cases = [...xml.matchAll(/<testcase\b([^>]*)>([\s\S]*?)<\/testcase>|<testcase\b([^>]*)\/>/g)];
  const rows = cases.map((m) => {
    const attrs = m[1] ?? m[3] ?? '';
    const body = m[2] ?? '';
    const name = escapeCell(attrs.match(/\bname="([^"]*)"/)?.[1] ?? '(unnamed)');
    const file = escapeCell(attrs.match(/\bclassname="([^"]*)"/)?.[1] ?? '');
    const status = /<failure\b|<error\b/.test(body)
      ? '❌ failed'
      : /<skipped\b/.test(body)
        ? '⏭️ skipped'
        : '✅ passed';
    return `| ${status} | ${name} | ${file} |`;
  });
  const passed = rows.filter((r) => r.includes('✅')).length;
  markdown =
    `## Playwright tests — ${passed}/${rows.length} passed\n\n` +
    '| Result | Test | File |\n|---|---|---|\n' +
    rows.join('\n') +
    '\n\nFull HTML report: download the `playwright-report` artifact below.\n';
}

if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
} else {
  console.log(markdown);
}
