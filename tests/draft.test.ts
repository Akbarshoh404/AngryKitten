import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillFact, isDraft, withoutNote } from '../src/lib/draft.ts';

test('draft values are recognised', () => {
  assert.equal(isDraft('[Number] people'), true);
  assert.equal(isDraft('+998 90 000 00 00'), false);
  assert.equal(withoutNote('[Draft] Real text.'), 'Real text.');
});

test('a sentence with a draft value is left out, a real value is filled in', () => {
  const text = "Tell us what you're building. We reply within {replyTime}, usually with good questions.";
  assert.equal(fillFact(text, 'replyTime', '[two days]'), "Tell us what you're building.");
  assert.equal(fillFact(text, 'replyTime', 'a day').includes('within a day,'), true);
  assert.equal(fillFact('Online · replies within {replyTime}', 'replyTime', '[x]'), 'Online');
});
