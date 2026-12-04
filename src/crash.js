import api, { route } from '@forge/api';

// Words that describe each sample's bug, used to find old incidents about the same bug.
const BUG_WORDS = {
  'torn-writer': 'torn write',
  'safe-writer': 'torn write',
};

// Search Jira for past incidents (label "incident") that mention the same bug.
async function findPastIncidents(words, currentKey) {
  const skip = currentKey ? ` AND key != ${currentKey}` : '';
  const jql = `labels = incident AND text ~ "${words}"${skip} ORDER BY created DESC`;
  const res = await api
    .asApp()
    .requestJira(route`/rest/api/3/search/jql?jql=${jql}&fields=summary,status&maxResults=3`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.issues || []).map((i) => ({
    key: i.key,
    summary: i.fields.summary,
    status: i.fields.status ? i.fields.status.name : '',
  }));
}

// Run a crash test on our Go service, then look for past incidents if data was lost.
export async function runCrashTest(sample, issueKey) {
  const res = await api.fetch(`${process.env.SERVICE_URL}/crashtest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Api-Key': process.env.API_KEY,
    },
    // 10 runs keeps us under Forge's 25-second limit
    body: JSON.stringify({ sample, runs: 10, seed: 42 }),
  });
  if (!res.ok) {
    return { error: `Crash service said ${res.status}: ${await res.text()}` };
  }
  const result = await res.json();
  if (result.failed > 0) {
    result.pastIncidents = await findPastIncidents(BUG_WORDS[sample], issueKey);
  }
  return result;
}