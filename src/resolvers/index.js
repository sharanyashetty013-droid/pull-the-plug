import Resolver from '@forge/resolver';
import { runCrashTest } from '../crash';

const resolver = new Resolver();

// Called by the Jira panel
resolver.define('runCrashTest', ({ payload, context }) =>
  runCrashTest(payload.sample, context.extension.issue.key)
);

export const handler = resolver.getDefinitions();