import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTargetScrollLeft,
  getNextSlideIndex,
  getPrevSlideIndex,
} from './galleryScroll';

test('getNextSlideIndex loops seamlessly across 6 slides', () => {
  assert.equal(getNextSlideIndex(0, 6), 1);
  assert.equal(getNextSlideIndex(4, 6), 5);
  assert.equal(getNextSlideIndex(5, 6), 0);
});

test('getPrevSlideIndex loops backward seamlessly', () => {
  assert.equal(getPrevSlideIndex(0, 6), 5);
  assert.equal(getPrevSlideIndex(3, 6), 2);
});

test('computeTargetScrollLeft clamps within container maxScrollLeft', () => {
  assert.equal(computeTargetScrollLeft(0, 248, 12, 400), 0);
  assert.equal(computeTargetScrollLeft(1, 248, 12, 400), 260);
  assert.equal(computeTargetScrollLeft(3, 248, 12, 400), 400);
});
