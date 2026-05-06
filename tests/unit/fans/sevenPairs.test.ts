/**
 * 七對子（SevenPairs）單元測試
 *
 * 七對子條件：手牌由 7 組不同的對子構成
 * 注意：台灣規則不接受「龍七對」（同一種牌四張拆兩對）
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('七對子 (SevenPairs)', () => {
  // --- 正例 ---

  it('7 組不同對子 → 含七對子', () => {
    const tiles = ['1m','1m','3m','3m','5m','5m','7m','7m','2p','2p','4p','4p','6p','6p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('七對子')
    expect(result.isWin).toBe(true)
  })

  it('跨花色 7 對子 → 含七對子', () => {
    const tiles = ['1m','1m','9m','9m','1p','1p','9p','9p','1s','1s','9s','9s','1z','1z']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('七對子')
  })

  // --- 負例 ---

  it('同一種牌四張（龍七對）→ 不含七對子', () => {
    // 1m×4 當兩對，台灣規則不認
    const tiles = ['1m','1m','1m','1m','3m','3m','5m','5m','7m','7m','2p','2p','4p','4p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('七對子')
  })

  it('非七對牌型 → 不含七對子', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('七對子')
  })
})
