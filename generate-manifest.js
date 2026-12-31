const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error('Usage: node generate-manifest.js 1.0.1');
  process.exit(1);
}
const dir = path.join(__dirname, 'mods');
const names = fs.readdirSync(dir).filter(n => n.toLowerCase().endsWith('.jar')).sort();
if (!names.length) throw new Error('No mods found');
const files = names.map(name => {
  if (!name.toLowerCase().endsWith('.jar') || /[\\/\x00-\x1f]/.test(name) || name === '.' || name === '..') throw new Error('Unsupported filename: ' + name);
  const data = fs.readFileSync(path.join(dir, name));
  return {name, size:data.length, sha256:crypto.createHash('sha256').update(data).digest('hex')};
});
fs.writeFileSync(path.join(__dirname, 'modpack.json'), JSON.stringify({
  schemaVersion:1, version, minecraft:'1.20.1', loader:'fabric', files
}, null, 2) + '\n');
console.log('Generated modpack.json for ' + files.length + ' mods, version ' + version);

