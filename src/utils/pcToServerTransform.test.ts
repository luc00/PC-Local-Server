import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PC_MONITOR_QUAD,
  SERVER_BAY1_QUAD,
  TRANSFORM_DURATION_SEC,
  computeTransformFrame,
  getPhaseForProgress,
  lerpQuad,
  quadToRoundedPath,
} from './pcToServerTransform.ts';

describe('pcToServerTransform mechanical choreography', () => {
  it('interpolates quad vertices accurately and generates valid SVG rounded paths', () => {
    const start = lerpQuad(PC_MONITOR_QUAD, SERVER_BAY1_QUAD, 0);
    const end = lerpQuad(PC_MONITOR_QUAD, SERVER_BAY1_QUAD, 1);

    assert.deepEqual(start, PC_MONITOR_QUAD);
    assert.deepEqual(end, SERVER_BAY1_QUAD);

    const path = quadToRoundedPath(SERVER_BAY1_QUAD, 10);
    assert.match(path, /^M [\d.]+ [\d.]+ Q .* Z$/);
    const sharp = quadToRoundedPath(SERVER_BAY1_QUAD, 0);
    assert.match(sharp, /^M [\d.]+ [\d.]+ L .* Z$/);
  });

  it('progresses monotonically through all 6 transformation phases', () => {
    assert.equal(getPhaseForProgress(0.0).id, 'pc_ready');
    assert.equal(getPhaseForProgress(0.2).id, 'detach');
    assert.equal(getPhaseForProgress(0.45).id, 'transform');
    assert.equal(getPhaseForProgress(0.68).id, 'lock_bays');
    assert.equal(getPhaseForProgress(0.86).id, 'deploy_details');
    assert.equal(getPhaseForProgress(1.0).id, 'server_ready');
  });

  it('starts strictly on the left PC silhouette and ends strictly on the right 3-bay server silhouette', () => {
    const first = computeTransformFrame(0, TRANSFORM_DURATION_SEC, false);
    const bay1Start = first.plates.find((p) => p.id === 'bay1')!;
    assert.deepEqual(bay1Start.quad, PC_MONITOR_QUAD);
    assert.equal(first.neckAlpha, 1);
    assert.ok(first.ventBars.every((b) => b.opacity === 0));
    assert.ok(first.powerRings.every((r) => r.opacity === 0));
    assert.equal(first.isComplete, false);

    // Mid-transformation must sit between left PC and right Server with active blueprint rails
    const mid = computeTransformFrame(0.48, TRANSFORM_DURATION_SEC, false);
    const bay1Mid = mid.plates.find((p) => p.id === 'bay1')!;
    assert.ok(bay1Mid.quad[0].x > PC_MONITOR_QUAD[0].x + 120);
    assert.ok(bay1Mid.quad[0].x < SERVER_BAY1_QUAD[0].x - 80);
    assert.ok(mid.railOpacity > 0.4);
    assert.ok(mid.shardOpacity > 0.3);

    const last = computeTransformFrame(1, TRANSFORM_DURATION_SEC, false);
    const bay1End = last.plates.find((p) => p.id === 'bay1')!;
    assert.deepEqual(bay1End.quad, SERVER_BAY1_QUAD);
    assert.equal(last.neckAlpha, 0);
    assert.equal(last.ventBars.length, 15);
    assert.equal(last.slotBars.length, 3);
    assert.equal(last.powerRings.length, 3);
    assert.equal(last.topBars.length, 2);
    assert.ok(last.ventBars.every((b) => b.opacity === 1));
    assert.ok(last.slotBars.every((b) => b.opacity === 1));
    assert.ok(last.powerRings.every((r) => r.opacity === 1));
    assert.ok(last.topBars.every((b) => b.opacity === 1));
    assert.equal(last.isComplete, true);
  });

  it('respects reducedMotion by suppressing mid-air shards and spark ticks', () => {
    const midReduced = computeTransformFrame(0.48, TRANSFORM_DURATION_SEC, true);
    const sparkReduced = computeTransformFrame(0.76, TRANSFORM_DURATION_SEC, true);

    assert.equal(midReduced.shardOpacity, 0);
    assert.equal(sparkReduced.sparks.length, 0);
    assert.equal(sparkReduced.lockStampOpacity, 0);
  });

  it('clamps out-of-range progress cleanly without NaN', () => {
    const low = computeTransformFrame(-2);
    const high = computeTransformFrame(5);
    const bad = computeTransformFrame(Number.NaN);

    assert.equal(low.progress, 0);
    assert.equal(high.progress, 1);
    assert.equal(bad.progress, 0);
    assert.equal(high.isComplete, true);
  });
});
