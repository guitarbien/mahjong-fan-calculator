/**
 * 對對胡（AllTriplets）單元測試
 *
 * 對對胡條件：四組刻子 + 一組對子
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('對對胡 (AllTriplets)', () => {
  // --- 正例 ---

  it('四組刻子 + 對子 → 含對對胡', () => {
    // 1m1m1m 3m3m3m 5m5m5m 7m7m7m 2p2p
    const tiles = ['1m','1m','1m','3m','3m','3m','5m','5m','5m','7m','7m','7m','2p','2p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('對對胡')
    expect(result.isWin).toBe(true)
  })

  it('跨花色四組刻子 + 對子 → 含對對胡', () => {
    const tiles = ['2m','2m','2m','4p','4p','4p','6s','6s','6s','3z','3z','3z','1m','1m']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('對對胡')
  })

  // --- 負例 ---

  it('含順子的胡牌 → 不含對對胡', () => {
    const tiles = ['1m','2m','3m','4m','4m','4m','5m','5m','5m','7m','7m','7m','2p','2p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('對對胡')
  })

  it('七對子 → 不含對對胡（沒有刻子）', () => {
    const tiles = ['1m','1m','3m','3m','5m','5m','7m','7m','2p','2p','4p','4p','6p','6p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('對對胡')
  })
})
