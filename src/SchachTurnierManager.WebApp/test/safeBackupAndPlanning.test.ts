import test from 'node:test';
import assert from 'node:assert/strict';
import { backupImportSummary, createBackupImportGuard } from '../src/lib/backupImportGuard.ts';
import { twzOf } from '../src/lib/playerForms.ts';
import { buildTournamentAssistantRecommendation, defaultTournamentAssistantForm } from '../src/lib/tournamentAssistant.ts';

const id = 'a248b567-a3d2-4e31-b21c-fb0e935af8ac';
test('valid case-insensitive keys, non-empty ID and an actual round list are required', () => {
  assert.deepEqual(backupImportSummary({ ID: id.toUpperCase(), Rounds: [{}] }), { id, roundCount: 1 });
  for (const invalid of [null, [], { id }, { id, rounds: 1 }, { id: 'invalid', rounds: [] },
    { id, Id: id, rounds: [] }, { id, rounds: [], ROUNDS: [] },
    { id: '00000000-0000-0000-0000-000000000000', rounds: [] }]) {
    assert.equal(backupImportSummary(invalid), null);
  }
});
test('one reviewed payload allows one submit, even after rapid clicks', () => {
  const guard = createBackupImportGuard();
  const request = guard.begin('reviewed')!;
  assert.ok(Object.isFrozen(request));
  assert.equal(guard.begin('other'), null);
  assert.equal(guard.dispatch({...request}), false);
  assert.equal(guard.dispatch(request), true);
  assert.equal(guard.dispatch(request), false);
  assert.equal(guard.finish(request), true);
  assert.equal(guard.dispatch(request), false);
});
test('editing or changing selection revokes confirmation and stale completions', () => {
  const guard = createBackupImportGuard();
  const first = guard.begin('old')!;
  guard.invalidate();
  const second = guard.begin('new')!;
  assert.equal(guard.dispatch(first), false);
  assert.equal(guard.finish(first), false);
  assert.ok(guard.dispatch(second));
  guard.invalidate();
  assert.equal(guard.isCurrent(second), false);
  assert.equal(guard.finish(second), false);
});
test('TWZ respects selected priority, falling back only to positive values', () => {
  const rating = { manualTwz: 0, dwz: 1800, elo: 2000, rapidElo: 2100, blitzElo: 1900 };
  assert.deepEqual([0,1,2].map(source => twzOf({ rating }, source)), [1800,2000,2100]);
  assert.equal(twzOf({ rating: {...rating, rapidElo: -1} }, 2), 1900);
  assert.equal(twzOf({ rating: {...rating, manualTwz: 1600} }, 2), 1600);
});
for (const count of [2,3,4,5,6,7,8]) {
  test('round robin schedule covers every pair for ' + count + ' participants', () => {
    const plan = buildTournamentAssistantRecommendation({ ...defaultTournamentAssistantForm,
      playerCount: String(count), boardCount: String(Math.floor(count / 2)), availableMinutes: '300' });
    assert.equal(plan.format, 0);
    assert.equal(plan.estimatedBoards, Math.floor(count/2));
    assert.equal(plan.plannedRounds * plan.estimatedBoards, count*(count-1)/2);
    assert.equal(plan.estimatedTotalMinutes, plan.plannedRounds*plan.estimatedRoundMinutes + 20);
  });
}

test('late export never replaces an edit or unlocks a pending import', () => {
  const guard = createBackupImportGuard();
  const oldExport = guard.startExport()!;
  assert.ok(guard.acceptsExport(oldExport));
  guard.invalidate();
  assert.equal(guard.acceptsExport(oldExport), false);
  const secondExport = guard.startExport()!;
  const request = guard.begin('reviewed')!;
  assert.equal(guard.acceptsExport(secondExport), false);
  assert.equal(guard.startExport(), null);
  assert.ok(guard.dispatch(request));
  guard.invalidate();
  assert.ok(guard.busy);
  assert.equal(guard.begin('other'), null);
  assert.equal(guard.finish(request), false);
  assert.equal(guard.busy, false);
  assert.ok(guard.begin('other'));
});
