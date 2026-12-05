import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterExplorations,
  validateCollaborateForm,
  computeGenerativeField,
} from './portfolioLogic';
import { EXPLORATIONS } from '../data/naoData';

test('filterExplorations filters by category and search query accurately', () => {
  const all = filterExplorations(EXPLORATIONS, 'All', '');
  assert.equal(all.length, EXPLORATIONS.length);

  const arOnly = filterExplorations(EXPLORATIONS, '3D & AR', '');
  assert.equal(arOnly.length, 1);
  assert.equal(arOnly[0].id, 'spatial-light-architecture');

  const astrolabeQuery = filterExplorations(EXPLORATIONS, 'All', 'astrolabe');
  assert.equal(astrolabeQuery.length, 1);
  assert.equal(astrolabeQuery[0].category, 'Research & History');

  const noMatch = filterExplorations(EXPLORATIONS, 'Creative Coding', 'astrolabe');
  assert.equal(noMatch.length, 0);
});

test('validateCollaborateForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateCollaborateForm({
    name: ' ',
    email: 'not-an-email',
    focus: '',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.focus);
  assert.ok(invalid.errors.message);

  const valid = validateCollaborateForm({
    name: 'Elena Vance',
    email: 'elena@studio.org',
    focus: '3D & AR Prototyping',
    message: 'Interested in collaborating on a spatial exhibition installation.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeGenerativeField returns bounded deterministic geometry across modes', () => {
  const contours = computeGenerativeField('contours', 14, 1.5, 0.5, 640, 360);
  assert.equal(contours.length, 14);
  assert.equal(contours[0].points.length, 43);

  const lattice = computeGenerativeField('lattice', 12, 2.0, 1.0, 640, 360);
  assert.ok(lattice.length >= 6);
  assert.equal(lattice[0].points.length, 12);

  const swarm = computeGenerativeField('swarm', 10, 1.2, 0.2, 640, 360);
  assert.equal(swarm.length, 10);
  assert.ok(swarm.some((c) => c.accent));
});
