/**
 * 複合番種（Compound Fans）單元測試
 *
 * 驗證同一手牌可同時成立多個番種，且台數正確加總
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('複合番種 (Compound)', () => {
  it('清一色 + 對對胡 → 兩種番種均含', () => {
    // 全萬子刻子：1m1m1m 3m3m3m 5m5m5m 7m7m7m 9m9m
    const tiles = ['1m','1m','1m','3m','3m','3m','5m','5m','5m','7m','7m','7m','9m','9m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('清一色')
    expect(fanNames).toContain('對對胡')
    expect(result.isWin).toBe(true)
  })

  it('混老頭 + 對對胡 → 兩種番種均含', () => {
    // 1m1m1m 9m9m9m 1p1p1p 9p9p9p 1z1z — 全么九刻子
    const tiles = ['1m','1m','1m','9m','9m','9m','1p','1p','1p','9p','9p','9p','1z','1z']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('混老頭')
    expect(fanNames).toContain('對對胡')
  })

  it('門清自摸 + 清一色 → 兩種番種均含', () => {
    // 全筒子順子，自摸
    const tiles = ['1p','2p','3p','4p','5p','6p','7p','8p','9p','1p','2p','3p','5p','5p']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('門清自摸')
    expect(fanNames).toContain('清一色')
  })

  it('複合番種台數 > 任一單一番種台數', () => {
    // 清一色（多台）+ 對對胡（多台）合計應大於任一個別台數
    const tiles = ['1m','1m','1m','3m','3m','3m','5m','5m','5m','7m','7m','7m','9m','9m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const individualMaxTai = Math.max(...result.fans.map(f => f.tai ?? 0))
    expect(result.total).toBeGreaterThan(individualMaxTai)
  })
})
