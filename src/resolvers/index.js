import Resolver from '@forge/resolver';
import api from '@forge/api';

const resolver = new Resolver();

// Called by the Jira panel: runs a crash test on our Go service and returns the result.
resolver.define('runCrashTest', async ({ payload }) => {
  const res = await api.fetch(`${process.env.SERVICE_URL}/crashtest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Api-Key': process.env.API_KEY,
    },
    // 10 runs keeps us under Forge's 25-second limit
    body: JSON.stringify({ sample: payload.sample, runs: 10, seed: 42 }),
  });
  if (!res.ok) {
    return { error: `Crash service said ${res.status}: ${await res.text()}` };
  }
  return await res.json();
});

export const handler = resolver.getDefinitions();