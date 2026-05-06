/**
 * 門清自摸（MenzenTsumo）單元測試
 *
 * 門清自摸條件：
 *  - 門清（無副露，menzen: true）
 *  - 自摸（自己抓到胡牌，tsumo: true）
 * 台灣規則：門清自摸通常算 1 台
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('門清自摸 (MenzenTsumo)', () => {
  // --- 正例 ---

  it('門清自摸平胡 → 含門清自摸', () => {
    // 1m2m3m 4m5m6m 7m8m9m 1p2p3p 5p5p，自摸
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('門清自摸')
    expect(result.isWin).toBe(true)
  })

  it('門清自摸對對胡 → 含門清自摸', () => {
    // 1m1m1m 3p3p3p 5s5s5s 7m7m7m 9p9p，自摸
    const tiles = ['1m','1m','1m','3p','3p','3p','5s','5s','5s','7m','7m','7m','9p','9p']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('門清自摸')
  })

  // --- 負例 ---

  it('榮和（非自摸）門清牌型 → 不含門清自摸', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('門清自摸')
  })
})
