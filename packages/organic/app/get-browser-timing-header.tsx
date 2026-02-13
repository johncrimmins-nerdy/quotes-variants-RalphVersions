import 'server-only';

export default async function getBrowserTimingHeader(): Promise<string> {
  const newrelic = await import(/* webpackIgnore: true */ 'newrelic').then((mod) => mod.default);
  return newrelic.getBrowserTimingHeader({
    allowTransactionlessInjection: true,
    hasToRemoveScriptWrapper: true,
  });
}
