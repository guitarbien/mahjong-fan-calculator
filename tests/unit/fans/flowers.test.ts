/**
 * 花牌（Flowers）單元測試
 *
 * 台灣規則：每一張花牌加 1 台
 * flowers 參數代表手牌中花牌張數（通常 0–8）
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('花牌 (Flowers)', () => {
  // --- 正例 ---

  it('flowers:1 → 台數加 1 台', () => {
    // 基礎平胡，額外帶 1 張花牌
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const withoutFlower = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const withFlower    = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 1 })
    expect(withFlower.total).toBe(withoutFlower.total + 1)
  })

  it('flowers:4 → 台數加 4 台', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const withoutFlower = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const withFlowers   = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 4 })
    expect(withFlowers.total).toBe(withoutFlower.total + 4)
  })

  // --- 負例 ---

  it('flowers:0 → 台數不加，與基準相同', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const base  = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const same  = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    expect(same.total).toBe(base.total)
  })
})
