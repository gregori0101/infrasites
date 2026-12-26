import { test, expect } from 'bun:test';
import { redirectToConsole } from './platformRedirect';

test('all platform entries redirect to the console root without forwarding private URL data', () => {
  for (const pathname of ['/', '/login', '/monitoramento', '/checklist', '/unknown']) {
    const destinations = [];
    redirectToConsole({
      pathname,
      search: '?token=private',
      hash: '#private',
      replace: (url) => destinations.push(url),
    });
    expect(destinations).toEqual(['https://netops-console.com/']);
  }
});