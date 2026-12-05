import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBioOutput, getTaglineText } from './bioFormatter';

test('getTaglineText returns expected taglines', () => {
  assert.equal(getTaglineText('beyond'), 'Think Beyond. Create Reality.');
  assert.equal(getTaglineText('evolve'), 'Think. Explore. Build. Evolve.');
});

test('formatBioOutput produces clean GitHub Markdown without repetition in synthesized mode', () => {
  const md = formatBioOutput('synthesized', 'github', {
    includeInterestsList: true,
    taglineChoice: 'beyond',
  });

  assert.match(md, /^# NAO/m);
  assert.match(md, /\*\*Creative Technologist \| Digital Artist \| Technology Explorer\*\*/);
  assert.match(md, /### Areas of Interest/);
  assert.match(md, /- History, Philosophy & Ancient Knowledge/);
  assert.match(md, /\*\*Think Beyond\. Create Reality\.\*\*/);
  // Synthesized mode avoids repeating the inline comma-separated interests paragraph
  assert.equal(md.includes('My interests include software development'), false);
});

test('formatBioOutput respects platform formatting and Draft 1 option', () => {
  const linkedin = formatBioOutput('draft1', 'linkedin', {
    includeInterestsList: false,
    taglineChoice: 'evolve',
  });

  assert.match(linkedin, /^NAO — Creative Technologist & Independent Researcher/m);
  assert.equal(linkedin.includes('Focus Areas:'), false);
  assert.match(linkedin, /Think\. Explore\. Build\. Evolve\./);
});
