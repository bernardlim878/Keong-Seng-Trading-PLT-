import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppInquiryUrl,
  formatWhatsAppInquiryMessage,
  INITIAL_FORM_DATA,
  validateSiteAssessmentForm,
  type SiteAssessmentFormData,
} from './whatsapp';

test('validateSiteAssessmentForm flags missing required fields', () => {
  const errors = validateSiteAssessmentForm(INITIAL_FORM_DATA);
  assert.ok(errors.picName);
  assert.ok(errors.companyBrand);
  assert.ok(errors.mallName);
  assert.equal(errors.lotSizeSqFt, undefined);
});

test('validateSiteAssessmentForm rejects invalid lot size values', () => {
  const invalid: SiteAssessmentFormData = {
    ...INITIAL_FORM_DATA,
    picName: 'Ahmad Razak',
    companyBrand: 'Kuala Retail Sdn Bhd',
    mallName: 'Pavilion Kuala Lumpur',
    lotSizeSqFt: '-500',
  };
  const errors = validateSiteAssessmentForm(invalid);
  assert.ok(errors.lotSizeSqFt);
});

test('validateSiteAssessmentForm rejects invalid googleMapsLink URLs', () => {
  const invalid: SiteAssessmentFormData = {
    ...INITIAL_FORM_DATA,
    picName: 'Ahmad Razak',
    companyBrand: 'Kuala Retail Sdn Bhd',
    mallName: 'Pavilion Kuala Lumpur',
    googleMapsLink: 'not-a-valid-url',
  };
  const errors = validateSiteAssessmentForm(invalid);
  assert.ok(errors.googleMapsLink);
});

test('validateSiteAssessmentForm passes with valid inputs, comma-formatted lot size, and Google Maps URL', () => {
  const valid: SiteAssessmentFormData = {
    picName: 'Lim Wei Jian',
    companyBrand: 'Maison Atelier Sdn Bhd',
    serviceRequired: 'Store / Office Closure (Bare-Shell Reinstatement)',
    mallName: 'Mid Valley Megamall',
    lotSizeSqFt: '1,850',
    targetDate: '2026-12-30',
    googleMapsLink: 'https://maps.app.goo.gl/example123',
    scopeNotes: 'Night shift reinstatement and physical handover.',
  };
  const errors = validateSiteAssessmentForm(valid);
  assert.deepEqual(errors, {});
});

test('formatWhatsAppInquiryMessage formats all fields cleanly', () => {
  const valid: SiteAssessmentFormData = {
    picName: 'Lim Wei Jian',
    companyBrand: 'Maison Atelier Sdn Bhd',
    serviceRequired: 'Store / Office Closure (Bare-Shell Reinstatement)',
    mallName: 'Menara TRX Office Tower',
    lotSizeSqFt: '1850',
    targetDate: '2026-12-30',
    googleMapsLink: 'https://maps.app.goo.gl/trxOffice',
    scopeNotes: 'Night shift reinstatement.',
  };
  const message = formatWhatsAppInquiryMessage(valid);
  assert.match(message, /PIC Name: Lim Wei Jian/);
  assert.match(message, /Company \/ Brand: Maison Atelier Sdn Bhd/);
  assert.match(message, /Service Required: Store \/ Office Closure \(Bare-Shell Reinstatement\)/);
  assert.match(message, /Mall \/ Office Building: Menara TRX Office Tower/);
  assert.match(message, /Estimated Size: 1850 sq\.ft/);
  assert.match(message, /Target Handover Date: 2026-12-30/);
  assert.match(message, /Google Maps Link: https:\/\/maps\.app\.goo\.gl\/trxOffice/);
  assert.match(message, /Scope Notes: Night shift reinstatement\./);
});

test('buildWhatsAppInquiryUrl encodes message for wa.me endpoint', () => {
  const valid: SiteAssessmentFormData = {
    picName: 'Siti Nurhaliza',
    companyBrand: 'Seri Botanica',
    serviceRequired: 'New Setup (Mall & Office Plaster Ceiling / Fit-Out)',
    mallName: 'Sunway Pyramid',
    lotSizeSqFt: '2400',
    targetDate: '2027-01-15',
    googleMapsLink: '',
    scopeNotes: 'Full plaster ceiling and hoarding.',
  };
  const url = buildWhatsAppInquiryUrl('+60 12-345 6789', valid);
  assert.ok(url.startsWith('https://wa.me/60123456789?text='));
  assert.ok(decodeURIComponent(url).includes('Sunway Pyramid'));
  assert.ok(decodeURIComponent(url).includes('2400 sq.ft'));
  assert.ok(decodeURIComponent(url).includes('Google Maps Link: Not provided'));
});
