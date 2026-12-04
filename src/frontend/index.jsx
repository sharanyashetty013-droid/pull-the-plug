import React, { useState } from 'react';
import ForgeReconciler, { Text, Button, Stack, Inline, SectionMessage, Spinner, Link } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const run = async (sample) => {
    setLoading(true);
    setResult(null);
    try {
      setResult(await invoke('runCrashTest', { sample }));
    } catch (e) {
      setResult({ error: String(e) });
    }
    setLoading(false);
  };

  const broken = result && result.results ? result.results.filter((r) => !r.ok).slice(0, 3) : [];
  const past = result && result.pastIncidents ? result.pastIncidents : [];

  return (
    <Stack space="space.200">
      <Text>We kill the program in the middle of saving, then check if the data survived.</Text>
      <Inline space="space.100">
        <Button appearance="primary" onClick={() => run('torn-writer')} isDisabled={loading}>Pull the plug: torn writer</Button>
        <Button onClick={() => run('safe-writer')} isDisabled={loading}>Pull the plug: safe writer</Button>
      </Inline>

      {loading && (
        <Inline space="space.100" alignBlock="center">
          <Spinner />
          <Text>Crashing it 10 times…</Text>
        </Inline>
      )}

      {result && result.error && (
        <SectionMessage appearance="error" title="Could not run the crash test">
          <Text>{result.error}</Text>
        </SectionMessage>
      )}

      {result && !result.error && result.failed > 0 && (
        <SectionMessage appearance="error" title={`Data lost in ${result.failed} of ${result.runs} crashes`}>
          {broken.map((r) => (
            <Text key={r.run}>Run {r.run}: killed after {r.killedAfterMs} ms. {r.message}</Text>
          ))}
          <Text>Replay these exact crashes with seed {result.seed}.</Text>
        </SectionMessage>
      )}

      {past.length > 0 && (
        <SectionMessage appearance="warning" title="This happened before">
          {past.map((i) => (
            <Text key={i.key}>
              <Link href={`/browse/${i.key}`}>{i.key}</Link>: {i.summary} ({i.status})
            </Text>
          ))}
        </SectionMessage>
      )}

      {result && !result.error && result.failed === 0 && (
        <SectionMessage appearance="success" title={`No data lost in ${result.runs} crashes`}>
          <Text>This code survived every crash.</Text>
        </SectionMessage>
      )}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);