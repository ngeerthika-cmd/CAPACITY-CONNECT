import { CompetencySkill, CertificateRecord } from '../types';

/**
 * Calculates overall competency readiness as a percentage
 * based on officer level vs benchmark target level across assessed skills.
 */
export function calculateCompetencyReadiness(skills: CompetencySkill[]): number {
  if (!skills || skills.length === 0) return 0;
  
  let totalOfficer = 0;
  let totalBenchmark = 0;

  for (const s of skills) {
    totalOfficer += Math.min(s.officerLevel, s.benchmarkLevel);
    totalBenchmark += s.benchmarkLevel;
  }

  if (totalBenchmark === 0) return 0;
  return Math.round((totalOfficer / totalBenchmark) * 100);
}

/**
 * Calculates gap delta between officer level and department benchmark.
 */
export function calculateGap(officerLevel: number, benchmarkLevel: number): {
  gap: number;
  label: string;
  isMet: boolean;
  priority: 'Met' | 'Moderate' | 'High Priority';
} {
  const gap = officerLevel - benchmarkLevel;
  if (gap >= 0) {
    return { gap: 0, label: 'Met', isMet: true, priority: 'Met' };
  }
  const delta = Math.abs(gap);
  return {
    gap,
    label: `${gap} (High)`,
    isMet: false,
    priority: delta >= 2 ? 'High Priority' : 'Moderate',
  };
}

/**
 * Generates a standard MoES Karmayogi verifiable Certificate ID
 */
export function generateCertificateId(courseCode: string): string {
  const cleanCode = courseCode.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  return `MOES-CAP-2026-${cleanCode}-${randomSuffix}`;
}

/**
 * Verifies certificate code against repository (case insensitive trimmed)
 */
export function verifyCertificate(
  certId: string,
  records: CertificateRecord[]
): CertificateRecord | null {
  if (!certId) return null;
  const clean = certId.trim().toUpperCase();
  return records.find((r) => r.certificateId.trim().toUpperCase() === clean) || null;
}
