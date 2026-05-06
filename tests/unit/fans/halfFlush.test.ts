/**
 * 混一色（HalfFlush）單元測試
 *
 * 混一色條件：手牌只含一種數牌花色 + 任意字牌（風牌/三元牌）
 * 注意：與清一色互斥（清一色優先）
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('混一色 (HalfFlush)', () => {
  // --- 正例 ---

  it('萬子 + 字牌 → 含混一色', () => {
    // 1m2m3m 4m5m6m 7m8m9m 1z1z1z 2m2m
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1z','1z','1z','2m','2m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('混一色')
    expect(result.isWin).toBe(true)
  })

  it('條子 + 多種字牌 → 含混一色', () => {
    const tiles = ['1s','1s','1s','3s','3s','3s','5s','5s','5s','1z','1z','2z','2z','7s']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('混一色')
  })

  // --- 負例 ---

  it('全數牌單色（清一色）→ 不含混一色', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1m','2m','3m','5m','5m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('混一色')
  })

  it('兩種數牌花色混 → 不含混一色', () => {
    const tiles = ['1m','2m','3m','1p','2p','3p','4p','5p','6p','1z','1z','1z','2m','2m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('混一色')
  })
})
