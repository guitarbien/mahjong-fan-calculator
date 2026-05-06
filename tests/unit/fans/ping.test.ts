/**
 * 平胡（Ping）單元測試
 *
 * 平胡條件（台灣規則）：
 *  - 四組順子（不含刻子）+ 一組對子
 *  - 必須門清（無副露）
 *  - 不限定邊張/坎張
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('平胡 (Ping)', () => {
  // --- 正例 ---

  it('四組順子 + 對子，門清自摸 → 含平胡', () => {
    // 1m2m3m 4m5m6m 7m8m9m 1p2p3p 5p5p
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('平胡')
  })

  it('四組順子 + 對子，榮和 → 含平胡', () => {
    // 2m3m4m 5m6m7m 1p2p3p 7p8p9p 2s2s
    const tiles = ['2m','3m','4m','5m','6m','7m','1p','2p','3p','7p','8p','9p','2s','2s']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('平胡')
    expect(result.isWin).toBe(true)
  })

  // --- 負例 ---

  it('含刻子的胡牌 → 不含平胡', () => {
    // 1m1m1m 2m3m4m 5m6m7m 1p2p3p 8p8p
    const tiles = ['1m','1m','1m','2m','3m','4m','5m','6m','7m','1p','2p','3p','8p','8p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('平胡')
  })

  it('七對子 → 不含平胡（順子數為零）', () => {
    const tiles = ['1m','1m','2m','2m','3m','3m','4m','4m','5m','5m','6m','6m','7m','7m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('平胡')
  })
})
