/**
 * 混老頭（AllTerminalsAndHonors）單元測試
 *
 * 混老頭條件：所有手牌均為么九牌（1、9）或字牌（風牌/三元牌）
 * 因么九牌無法組順子，牌型必為刻子 + 對子
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('混老頭 (AllTerminalsAndHonors)', () => {
  // --- 正例 ---

  it('全么九刻子 + 字牌對子 → 含混老頭', () => {
    // 1m1m1m 9m9m9m 1p1p1p 9p9p9p 1z1z
    const tiles = ['1m','1m','1m','9m','9m','9m','1p','1p','1p','9p','9p','9p','1z','1z']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('混老頭')
    expect(result.isWin).toBe(true)
  })

  it('1/9/字牌混合刻子 + 么九對子 → 含混老頭', () => {
    // 9s9s9s 1z1z1z 7z7z7z 9m9m9m 1s1s
    const tiles = ['9s','9s','9s','1z','1z','1z','7z','7z','7z','9m','9m','9m','1s','1s']
    const result = calculateFan(tiles, { tsumo: true, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).toContain('混老頭')
  })

  // --- 負例 ---

  it('含 2–8 數牌 → 不含混老頭', () => {
    // 1m2m3m 含了2、3不是么九牌
    const tiles = ['1m','2m','3m','1p','1p','1p','9p','9p','9p','1z','1z','1z','9m','9m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('混老頭')
  })

  it('平胡牌型（全順子）→ 不含混老頭', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const fanNames = result.fans.map(f => f.name)
    expect(fanNames).not.toContain('混老頭')
  })
})
