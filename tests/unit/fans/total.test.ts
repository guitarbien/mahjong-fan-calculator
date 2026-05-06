/**
 * 台數加總（Total）單元測試
 *
 * 驗證 FanResult.total 為所有番種台數正確加總：
 *  - 單一番種台數等於 result.total（無其他番種時）
 *  - 多番種台數加總正確
 *  - 花牌台數疊加正確
 *  - 不胡牌時 total 為 0
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('台數加總 (Total)', () => {
  it('不胡牌時 total 為 0', () => {
    // 隨機亂牌（非合法胡牌型）
    const tiles = ['1m','3m','5m','7m','9m','2p','4p','6p','8p','1s','3s','5s','7s','2z']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    expect(result.isWin).toBe(false)
    expect(result.total).toBe(0)
  })

  it('total 等於 fans 中所有 tai 之和', () => {
    // 清一色 + 對對胡：1m刻 3m刻 5m刻 7m刻 9m對
    const tiles = ['1m','1m','1m','3m','3m','3m','5m','5m','5m','7m','7m','7m','9m','9m']
    const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const sumFromFans = result.fans.reduce((acc, f) => acc + (f.tai ?? 0), 0)
    expect(result.total).toBe(sumFromFans)
  })

  it('花牌台數正確計入 total', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const noFlower = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const twoFlower = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 2 })
    expect(twoFlower.total).toBe(noFlower.total + 2)
  })

  it('門清自摸貢獻 1 台', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const ron   = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
    const tsumo = calculateFan(tiles, { tsumo: true,  menzen: true, flowers: 0 })
    // 自摸多一個「門清自摸」番種，total 應比榮和多至少 1 台
    expect(tsumo.total).toBeGreaterThanOrEqual(ron.total + 1)
  })
})
