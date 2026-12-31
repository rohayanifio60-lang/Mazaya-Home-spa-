import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  getJakartaTimeInfo,
  WHATSAPP_DISPLAY,
} from './jakartaTime';
import {
  filterTreatments,
  TREATMENTS,
  UI_COPY,
} from '../data/editorialContent';

test('getJakartaTimeInfo converts UTC into GMT+7 Jakarta time accurately', () => {
  // 2026-12-30T17:30:45Z => 2026-12-31T00:30:45 in Jakarta (GMT+7)
  const utcDate = new Date('2026-12-30T17:30:45.000Z');
  const infoId = getJakartaTimeInfo(utcDate, 'id');

  assert.equal(infoId.hours, 0);
  assert.equal(infoId.minutes, 30);
  assert.equal(infoId.seconds, 45);
  assert.equal(infoId.formattedTime, '00:30:45');
  assert.equal(infoId.isNightInJakarta, true);
  assert.equal(infoId.timezoneLabel, 'GMT+7 JAKARTA (WIB)');
  assert.match(infoId.formattedDate, /31 Desember 2026/);
});

test('getJakartaTimeInfo detects day vs night thresholds in Jakarta (06:00 - 17:59 day)', () => {
  const beforeDawn = getJakartaTimeInfo(new Date('2026-12-30T22:59:00.000Z'), 'en'); // 05:59 WIB
  assert.equal(beforeDawn.hours, 5);
  assert.equal(beforeDawn.isNightInJakarta, true);

  const morning = getJakartaTimeInfo(new Date('2026-12-30T23:00:00.000Z'), 'en'); // 06:00 WIB
  assert.equal(morning.hours, 6);
  assert.equal(morning.isNightInJakarta, false);

  const lateAfternoon = getJakartaTimeInfo(new Date('2026-12-31T10:59:00.000Z'), 'en'); // 17:59 WIB
  assert.equal(lateAfternoon.hours, 17);
  assert.equal(lateAfternoon.isNightInJakarta, false);

  const evening = getJakartaTimeInfo(new Date('2026-12-31T11:00:00.000Z'), 'en'); // 18:00 WIB
  assert.equal(evening.hours, 18);
  assert.equal(evening.isNightInJakarta, true);
});

test('buildWhatsAppUrl normalizes Indonesian local phone number 081401610376 to 6281401610376', () => {
  const url = buildWhatsAppUrl('Halo Mazaya', WHATSAPP_DISPLAY);
  assert.equal(url, 'https://wa.me/6281401610376?text=Halo%20Mazaya');
});

test('All six requested massage treatments exist with long-form ID and EN descriptions and zero pricing', () => {
  assert.equal(TREATMENTS.length, 6);
  const expectedIds = [
    'body-massage',
    'massage-lulur',
    'totok-wajah',
    'deep-tissue',
    'swedish-massage',
    'love-massage',
  ];
  assert.deepEqual(
    TREATMENTS.map((t) => t.id),
    expectedIds
  );

  const pricePattern = /(Rp\s?\d|\bIDR\s?\d|\$\d|\bUSD\s?\d)/i;

  for (const treatment of TREATMENTS) {
    assert.ok(treatment.longParagraphs.id.length >= 3);
    assert.ok(treatment.longParagraphs.en.length >= 3);
    const fullId = treatment.longParagraphs.id.join(' ');
    const fullEn = treatment.longParagraphs.en.join(' ');
    assert.ok(fullId.length > 350, `${treatment.id} ID description should be long-form`);
    assert.ok(fullEn.length > 350, `${treatment.id} EN description should be long-form`);
    assert.equal(pricePattern.test(fullId), false, `${treatment.id} ID must not contain prices`);
    assert.equal(pricePattern.test(fullEn), false, `${treatment.id} EN must not contain prices`);
  }

  assert.ok(UI_COPY.id.brandName === 'Mazaya Home Spa');
  assert.ok(UI_COPY.en.brandName === 'Mazaya Home Spa');
  assert.equal(filterTreatments(TREATMENTS, 'all').length, 6);
  assert.equal(filterTreatments(TREATMENTS, 'therapeutic').length, 2);
});

test('Editorial descriptions omit GMT+7 and splash includes privacy guarantees', () => {
  const serializedCopy = JSON.stringify(UI_COPY) + JSON.stringify(TREATMENTS);
  assert.equal(/GMT\s*\+?\s*7/i.test(serializedCopy), false);

  assert.ok(UI_COPY.id.splash.privacyTitle.length > 5);
  assert.ok(UI_COPY.id.splash.privacyDescription.length > 20);
  assert.ok(UI_COPY.en.splash.privacyTitle.length > 5);
  assert.ok(UI_COPY.en.splash.privacyDescription.length > 20);
});
