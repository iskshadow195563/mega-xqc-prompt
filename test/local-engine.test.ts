import test from 'node:test'
import assert from 'node:assert/strict'
import { LocalXqcifyEngine } from '../src/local-engine.ts'
import { isSubsequence } from './helpers.ts'

test('local rewrite keeps the original wording and explicit source constraints', () => {
  const engine = new LocalXqcifyEngine()
  const source = '幫我修復登入逾時，不要使用子代理，預算最多 2000 tokens，延遲要低於 250ms，詳見 `src/host.ts` 與 https://example.com/docs。'
  const result = engine.rewrite(source, {
    intensity: 'hivemind',
    targetLanguage: 'en',
    memes: ['swarm', 'zerg', 'hivemind', 'evaporate', 'rage', 'no_slop'],
  })
  assert.equal(result.language, 'en')
  assert.equal(result.intensity, 'hivemind')
  assert.ok(isSubsequence(source, result.rewritten), 'original text must remain an ordered subsequence')
  for (const literal of ['不要使用子代理', '預算最多 2000 tokens', '250ms', '`src/host.ts`', 'https://example.com/docs']) {
    assert.ok(result.rewritten.includes(literal), `missing literal ${literal}`)
  }
  assert.deepEqual(result.appliedMemes, ['rage', 'no_slop'])
  assert.deepEqual(result.constraints, ['no-subagents', 'budget-cap'])
  assert.deepEqual(result.warnings, [{
    code: 'conflict-meme-suppressed',
    memes: ['swarm', 'zerg', 'hivemind', 'evaporate'],
  }])
  assert.ok(!result.rewritten.includes('Spawn the swarms until they break'))
  assert.ok(!result.rewritten.includes('Evaporate tokens'))
})

test('automatic heavy tier avoids conflicts and invalid meme IDs are ignored', () => {
  const engine = new LocalXqcifyEngine()
  const source = 'Refactor the parser. Do not use subagents and keep it within a 1000 token budget.'
  const result = engine.rewrite(source, {
    intensity: 'hivemind',
    targetLanguage: 'zh',
    memes: ['not-a-meme' as any],
  })
  assert.ok(result.appliedMemes.length > 0)
  assert.ok(result.appliedMemes.every((id) => !['swarm', 'zerg', 'hivemind', 'evaporate'].includes(id)))
  assert.equal(result.warnings.length, 0)
  assert.deepEqual(result.constraints, ['no-subagents', 'budget-cap'])
  assert.ok(isSubsequence(source, result.rewritten))
})

test('unconstrained explicit memes are all applied, and rerolls vary across numbered seeds', () => {
  const engine = new LocalXqcifyEngine()
  const explicit = engine.rewrite('优化首页加载速度，并检查缓存策略。', {
    intensity: 'cook',
    targetLanguage: 'zh',
    memes: ['mega_cook', 'no_slop', 'test_you'],
    reroll: 0,
  })
  assert.deepEqual([...explicit.appliedMemes].sort(), ['mega_cook', 'no_slop', 'test_you'])
  assert.deepEqual(explicit.constraints, [])
  assert.deepEqual(explicit.warnings, [])

  const a = engine.rewrite('帮我排查登录超时的问题，并修复它。', { targetLanguage: 'zh', reroll: 0 })
  const b = engine.rewrite('帮我排查登录超时的问题，并修复它。', { targetLanguage: 'zh', reroll: 1 })
  assert.notEqual(a.rewritten, b.rewritten)
  assert.ok(isSubsequence('帮我排查登录超时的问题，并修复它。', a.rewritten))
})

test('read-only and no-commit constraints do not suppress unrelated memes', () => {
  const engine = new LocalXqcifyEngine()
  const result = engine.rewrite('Review this diff only. Read-only, do not commit, keep the existing API.', {
    intensity: 'rage',
    targetLanguage: 'en',
    memes: ['swarm', 'rage', 'no_slop'],
  })
  assert.deepEqual(result.constraints, ['read-only', 'no-commit', 'keep-api'])
  assert.deepEqual(result.appliedMemes, ['swarm', 'rage', 'no_slop'])
  assert.deepEqual(result.warnings, [])
})

test('Windows drive paths remain verbatim in local rewrites', () => {
  const engine = new LocalXqcifyEngine()
  const source = 'Fix C:\\repo\\src\\app.ts login timeout. Read-only; keep the 500ms setting.'
  const result = engine.rewrite(source, { targetLanguage: 'en', reroll: 3 })
  assert.ok(result.rewritten.includes('C:\\repo\\src\\app.ts'))
  assert.ok(result.rewritten.includes('500ms'))
  assert.ok(isSubsequence(source, result.rewritten))
})
