import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCompetencyReadiness,
  calculateGap,
  generateCertificateId,
  verifyCertificate,
} from './competency';
import { CompetencySkill, CertificateRecord } from '../types';

test('calculateCompetencyReadiness computes accurate ratio', () => {
  const mockSkills: CompetencySkill[] = [
    {
      id: '1',
      name: 'NWP',
      category: 'Modeling',
      officerLevel: 3,
      benchmarkLevel: 5,
      gapDelta: '-2',
      matchedTrainer: 'Dr. Yadav',
      matchedTrainerDetails: '',
      matchPct: 94,
      recommendedCourse: '',
      recommendedCourseCode: 'NWP-210',
    },
    {
      id: '2',
      name: 'Python',
      category: 'Computational',
      officerLevel: 2,
      benchmarkLevel: 5,
      gapDelta: '-3',
      matchedTrainer: 'Dr. Sharma',
      matchedTrainerDetails: '',
      matchPct: 93,
      recommendedCourse: '',
      recommendedCourseCode: 'PY-101',
    },
  ];

  // (3 + 2) / (5 + 5) = 5 / 10 = 50%
  const readiness = calculateCompetencyReadiness(mockSkills);
  assert.equal(readiness, 50);
});

test('calculateGap returns Met when officerLevel >= benchmarkLevel', () => {
  const result = calculateGap(4, 4);
  assert.equal(result.isMet, true);
  assert.equal(result.label, 'Met');
  assert.equal(result.priority, 'Met');
});

test('calculateGap returns High Priority when gap is -2 or worse', () => {
  const result = calculateGap(1, 4);
  assert.equal(result.isMet, false);
  assert.equal(result.gap, -3);
  assert.equal(result.priority, 'High Priority');
});

test('generateCertificateId contains MOES-CAP-2026 prefix and course code', () => {
  const certId = generateCertificateId('RAD-101');
  assert.match(certId, /^MOES-CAP-2026-RAD101-\d{5}$/);
});

test('verifyCertificate matches regardless of casing or extra spaces', () => {
  const records: CertificateRecord[] = [
    {
      certificateId: 'MOES-CAP-2026-74582',
      candidateName: 'Priya Sharma',
      officerEmail: 'priyasharma@imd.gov.in',
      courseCode: 'RAD-101',
      courseTitle: 'Doppler Radar Fundamentals & Product Interpretation',
      department: 'Satellite & Radar Meteorology',
      issueDate: '2026-04-12',
      score: 96,
      verified: true,
      authorizedSignatory: 'Dr. M. Ravichandran, Secretary MoES',
      accreditationAuthority: 'Mission Karmayogi (NPCSCB)',
    },
  ];

  const found = verifyCertificate('  moes-cap-2026-74582 ', records);
  assert.ok(found);
  assert.equal(found?.candidateName, 'Priya Sharma');

  const missing = verifyCertificate('INVALID-ID-123', records);
  assert.equal(missing, null);
});
