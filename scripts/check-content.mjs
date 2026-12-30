import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { aiToolkit, compass, heroStats, openSource, profile, settleFlow } from '../src/data/content.ts'

const contributions = openSource.map((item) => item.url)
assert.equal(new Set(contributions).size, contributions.length, 'Duplicate PR link')
assert.ok(openSource.every((item) => item.merged.startsWith('Merged')), 'Only merged entries belong here')
assert.ok(contributions.every((url) => /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+$/.test(url)))
assert.equal(Number(heroStats.find((stat) => stat.label === 'Open-source PRs merged')?.value), contributions.length)
assert.equal(aiToolkit.links.find((link) => link.primary)?.href, profile.github + '/QueryPilot')
assert.equal(compass.links.find((link) => link.label === 'Source')?.href, profile.github + '/compass')
assert.equal(settleFlow.links.find((link) => link.label === 'Source')?.href, profile.github + '/SettleFlow')
assert.ok(aiToolkit.demoSql.includes("country = 'Ireland'"))
assert.ok(aiToolkit.demoResult.every((row) => row.country === 'Ireland'))

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const structured = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
assert.ok(structured, 'Profile structured data missing')
const person = JSON.parse(structured[1]).mainEntity
assert.equal(person.name, profile.name)
assert.ok(person.sameAs.includes(profile.github))
assert.match(html, /3\+ years of software engineering experience/)
console.log('Portfolio content checks passed')
