/**
 * 清一色（FullFlush）單元測試
 *
 * 清一色條件：14 張手牌全部同一花色（萬/筒/條），不含字牌
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('清一色 (FullFlush)', () => {
  // --- 正例 ---

  it('全萬子胡牌 → 含清一色', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1m','2m','3m','5m','5m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('清一色')
  })

  it('全筒子刻子胡牌 → 含清一色', () => {
    const tiles = ['1p','1p','1p','3p','3p','3p','5p','5p','5p','7p','7p','7p','9p','9p']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('清一色')
    expect(result.isWin).toBe(true)
  })

  // --- 負例 ---

  it('混入一張字牌 → 不含清一色', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1m','2m','3m','1z','1z']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('清一色')
  })

  it('混合兩種花色 → 不含清一色', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','1p','2p','3p','4p','5p','6p','7p','7p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('清一色')
  })
})
