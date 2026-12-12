import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPECIES_DATA,
  DIVERSITY_METRICS,
  TOP_DETECTION_SPECIES,
  PRESENTER_META,
  computeSummaryCounts,
  filterSpecies,
  formatCoef,
  clampSlideIndex,
  getBirdImagePath,
  sig,
  nonSig,
} from './paperAnalysis';

test('SPECIES_DATA contains all 20 individually modeled Mediterranean forest bird species with AR & FR names', () => {
  assert.equal(SPECIES_DATA.length, 20);
  const codes = new Set(SPECIES_DATA.map((s) => s.code));
  assert.equal(codes.size, 20);
  assert.ok(SPECIES_DATA.every((s) => s.frenchName.trim().length > 0 && s.arabicName.trim().length > 0));
});

test('All 20 species portraits, cover page, and plate images exist in public/', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  assert.ok(fs.existsSync(path.join(publicDir, PRESENTER_META.coverImage.replace(/^\//, ''))));
  assert.ok(fs.existsSync(path.join(publicDir, PRESENTER_META.speciesPlateImage.replace(/^\//, ''))));
  for (const sp of SPECIES_DATA) {
    const imgRel = getBirdImagePath(sp.code).replace(/^\//, '');
    assert.ok(fs.existsSync(path.join(publicDir, imgRel)), `Missing bird image: ${imgRel}`);
  }
});

test('DIVERSITY_METRICS contains all 6 community diversity dimensions', () => {
  assert.equal(DIVERSITY_METRICS.length, 6);
});

test('Top 6 species account for ~61% of total 7,471 detections', () => {
  const sumTop6 = TOP_DETECTION_SPECIES.reduce((acc, s) => acc + s.detections, 0);
  assert.equal(sumTop6, 4573);
  const ratio = sumTop6 / 7471;
  assert.ok(ratio > 0.605 && ratio < 0.62, `Expected ~61%, got ${(ratio * 100).toFixed(2)}%`);
});

test('computeSummaryCounts matches Table 2, Table 3, and Table 4 counts accurately', () => {
  const counts = computeSummaryCounts(SPECIES_DATA);
  assert.equal(counts.tsfSignificant, 19);
  assert.equal(counts.wdSignificant, 14);
  assert.equal(counts.fireSeverityNegative, 7);
  assert.equal(counts.fireHeterogeneityPositive, 13);
  assert.equal(counts.unburntDensityPositive, 17);
  assert.equal(counts.salvageLoggingSignificant, 12);
  assert.equal(counts.salvageLoggingNegative, 10);
  assert.equal(counts.salvageLoggingPositive, 2);
  assert.equal(counts.woodDebrisPositive, 6);
  assert.equal(counts.woodDebrisNegative, 3);
});

test('filterSpecies partitions sedentary and migrant species cleanly', () => {
  const sedentary = filterSpecies(SPECIES_DATA, 'Sedentary');
  const migrant = filterSpecies(SPECIES_DATA, 'Migrant');
  assert.equal(sedentary.length + migrant.length, 20);
  assert.equal(migrant.length, 5);
  assert.equal(sedentary.length, 15);
});

test('formatCoef formats significant estimates and non-significant signs', () => {
  assert.equal(formatCoef(sig(0.93, 0.19)), '+0.93 ± 0.19');
  assert.equal(formatCoef(sig(-3.36, 0.91)), '-3.36 ± 0.91');
  assert.equal(formatCoef(nonSig('+')), '(+)');
  assert.equal(formatCoef(nonSig('-')), '(-)');
});

test('clampSlideIndex stays within 14-slide boundaries', () => {
  assert.equal(clampSlideIndex(-3, 14), 0);
  assert.equal(clampSlideIndex(18, 14), 13);
  assert.equal(clampSlideIndex(5, 14), 5);
});
