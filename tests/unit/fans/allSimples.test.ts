/**
 * 斷么九（AllSimples）單元測試
 *
 * 斷么九條件：手牌不含任何么九牌（1、9、字牌）
 * 只有 2–8 的數牌
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('斷么九 (AllSimples)', () => {
  // --- 正例 ---

  it('全部 2–8 數牌 → 含斷么九', () => {
    // 2m3m4m 5m6m7m 2p3p4p 5p6p7p 8s8s
    const tiles = ['2m','3m','4m','5m','6m','7m','2p','3p','4p','5p','6p','7p','8s','8s']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('斷么九')
    expect(result.isWin).toBe(true)
  })

  it('全刻子且無么九 → 含斷么九', () => {
    const tiles = ['2m','2m','2m','4p','4p','4p','6s','6s','6s','8s','8s','8s','3m','3m']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('斷么九')
  })

  // --- 負例 ---

  it('含 1（么牌）→ 不含斷么九', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','2p','3p','4p','5p','6p','7p','8s','8s']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('斷么九')
  })

  it('含字牌 → 不含斷么九', () => {
    const tiles = ['2m','3m','4m','5m','6m','7m','2p','3p','4p','5p','6p','7p','1z','1z']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('斷么九')
  })
})
