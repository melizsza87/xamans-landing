// XAMANS Engineering System: dependency-free, read-only evidence validation.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REQUIRED = Object.freeze({
  architecture: 'review', code_review: 'review', automated_tests: 'automated',
  security: 'automated', privacy: 'review', legal_mx: 'approval',
  legal_us_eu: 'assessment', otp_delivery: 'sandbox', music_generation: 'sandbox',
  payment_webhook: 'sandbox', private_download: 'sandbox',
  recovery_idempotency: 'sandbox', operational_readiness: 'review',
  release_owner: 'approval',
});
const sha = /^[a-f0-9]{40}$/;
const usable = v => typeof v === 'string' && v.trim().length > 0;
const reference = v => usable(v) && !/^(todo|tbd|pending|mock|fixture|simulated|placeholder|n\/a)$/i.test(v.trim());
const dateValid = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v;

export function evaluate(manifest, candidateSha) {
  const errors = [];
  const blocking = [];
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest))
    return { valid: false, go: false, errors: ['manifest must be an object'], blocking };
  if (manifest.schemaVersion !== 1) errors.push('unsupported schemaVersion');
  if (!usable(manifest.project)) errors.push('project required');
  const gates = manifest.gates;
  if (!gates || typeof gates !== 'object' || Array.isArray(gates))
    return { valid: false, go: false, errors: [...errors, 'gates required'], blocking };
  for (const id of Object.keys(gates)) if (!Object.hasOwn(REQUIRED, id)) errors.push('unknown gate: ' + id);
  for (const [id, mode] of Object.entries(REQUIRED)) {
    if (!Object.hasOwn(gates, id)) { errors.push('missing gate: ' + id); continue; }
    const g = gates[id];
    if (!g || !['pending','failed','passed'].includes(g.status)) { errors.push('invalid status: ' + id); continue; }
    if (g.status !== 'passed') {
      if (!usable(g.reason)) errors.push('reason required: ' + id);
      blocking.push(id + ': ' + g.status);
      continue;
    }
    if (g.mode !== mode || !reference(g.evidence) || !usable(g.reviewer) ||
        !dateValid(g.date) || !sha.test(g.candidateSha || '')) {
      errors.push('invalid evidence metadata: ' + id);
      blocking.push(id + ': invalid evidence');
      continue;
    }
    if (candidateSha && g.candidateSha !== candidateSha) blocking.push(id + ': stale candidate');
  }
  if (candidateSha !== undefined && !sha.test(candidateSha)) errors.push('candidate SHA must be 40 lowercase hex characters');
  return { valid: errors.length === 0, go: errors.length === 0 && blocking.length === 0 && sha.test(candidateSha || ''), errors, blocking };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [mode, candidateSha] = process.argv.slice(2);
  if (!['--validate','--release'].includes(mode) || (mode === '--release' && !sha.test(candidateSha || ''))) {
    console.error('Usage: node engineering/release-gate.mjs --validate | --release <candidate SHA>');
    process.exitCode = 2;
  } else {
    try {
      const m = JSON.parse(readFileSync(new URL('./release-evidence.json', import.meta.url), 'utf8'));
      const result = evaluate(m, candidateSha);
      console.log(JSON.stringify({ project: m.project, ...result, decision: result.go ? 'GO' : 'NO GO' }, null, 2));
      process.exitCode = !result.valid ? 2 : mode === '--release' && !result.go ? 1 : 0;
    } catch {
      console.error('Cannot read or parse release evidence manifest.');
      process.exitCode = 2;
    }
  }
}
