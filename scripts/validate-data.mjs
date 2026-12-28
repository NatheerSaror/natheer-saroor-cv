import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataDir = path.join(root, 'src', 'data');
const publicDir = path.join(root, 'public');

const errors = [];

function readJson(name) {
  const full = path.join(dataDir, name);
  if (!fs.existsSync(full)) {
    errors.push(`Missing data file: ${name}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in ${name}: ${err.message}`);
    return null;
  }
}

function assertPublicAsset(assetPath, context) {
  if (!assetPath) {
    errors.push(`Empty asset path in ${context}`);
    return;
  }
  if (/^https?:\/\//.test(assetPath)) return;
  const rel = assetPath.replace(/^\.\//, '').replace(/^\//, '');
  const full = path.join(publicDir, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing public asset "${assetPath}" referenced in ${context}`);
  }
}

const profile = readJson('profile.json');
const projects = readJson('projects.json');
const experience = readJson('experience.json');
const skills = readJson('skills.json');
const services = readJson('services.json');
const platforms = readJson('platforms.json');

if (profile) {
  assertPublicAsset(profile.resumePdf, 'profile.resumePdf');
  if (!profile.name?.ar || !profile.name?.en) errors.push('profile.name must have ar and en');
  if (!profile.email) errors.push('profile.email is required');
}

if (Array.isArray(projects)) {
  const seen = new Set();
  for (const p of projects) {
    if (seen.has(p.id)) errors.push(`Duplicate project id: ${p.id}`);
    seen.add(p.id);
    if (!p.title?.ar || !p.title?.en) errors.push(`Project ${p.id} missing localized title`);
    assertPublicAsset(p.cover, `projects[${p.id}].cover`);
    if (Array.isArray(p.gallery)) {
      for (const g of p.gallery) {
        assertPublicAsset(g.src, `projects[${p.id}].gallery`);
      }
    }
  }
}

if (experience && !Array.isArray(experience.experience)) {
  errors.push('experience.json must contain an "experience" array');
}

if (skills && !Array.isArray(skills.pillars)) {
  errors.push('skills.json must contain a "pillars" array');
}

if (!Array.isArray(services) || services.length === 0) {
  errors.push('services.json must be a non-empty array');
}

if (Array.isArray(platforms)) {
  for (const pl of platforms) {
    if (pl.url && !/^https:\/\//.test(pl.url)) {
      errors.push(`Platform ${pl.id} url must start with https:// (got "${pl.url}")`);
    }
  }
}

// Guard against local path leakage
const allJsonText = fs
  .readdirSync(dataDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => fs.readFileSync(path.join(dataDir, f), 'utf8'))
  .join('\n');

if (/file:\/\/\/|C:\\Users\\/i.test(allJsonText)) {
  errors.push('Found local filesystem path leaked inside src/data/*.json');
}

if (errors.length > 0) {
  console.error('❌ Data validation failed:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(
  `✅ Validation passed: ${projects.length} projects, ${services.length} services, ${platforms.length} platforms, 0 errors.`
);
