import { runCrashTest } from './crash';

// Called by the Rovo agent. Returns plain text that Rovo reads and explains.
export async function crashAction(payload) {
  const sample = payload.sample === 'safe-writer' ? 'safe-writer' : 'torn-writer';
  const issueKey = payload.context && payload.context.jira ? payload.context.jira.issueKey : undefined;
  const result = await runCrashTest(sample, issueKey);

  if (result.error) return `The crash test could not run: ${result.error}`;

  const lines = [`Crash test on ${sample}: data lost in ${result.failed} of ${result.runs} crashes (seed ${result.seed}).`];
  result.results
    .filter((r) => !r.ok)
    .slice(0, 3)
    .forEach((r) => lines.push(`Run ${r.run}: killed after ${r.killedAfterMs} ms. ${r.message}`));
  (result.pastIncidents || []).forEach((i) =>
    lines.push(`Past incident ${i.key}: ${i.summary} (${i.status})`)
  );
  return lines.join('\n');
}