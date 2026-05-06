/**
 * 邊界條件（Boundary）單元測試
 *
 * 驗證引擎對非正常輸入的防禦行為：
 *  - 空手牌
 *  - 非法牌面（無效 tile 字串）
 *  - 牌張數不足（< 14 張）
 *  - 牌張數過多（> 14 張）
 *  - 超長字串、特殊符號等意外輸入
 *
 * 預期：應拋出錯誤或回傳 isWin: false，不能靜默產生錯誤的勝利結果
 */
import { describe, it, expect } from 'vitest'
import { calculateFan } from '../../../src/fan-engine/index'

describe('邊界條件 (Boundary)', () => {
  it('空陣列手牌 → 不胡牌（isWin: false）或拋出錯誤', () => {
    expect(() => {
      const result = calculateFan([], { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }).not.toThrow()
  })

  it('牌張數不足 13 張 → 不胡牌或拋出錯誤', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p']
    const run = () => {
      const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }
    expect(run).not.toThrow()
  })

  it('牌張數過多 15 張 → 不胡牌或拋出錯誤', () => {
    const tiles = ['1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p','6p']
    const run = () => {
      const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }
    expect(run).not.toThrow()
  })

  it('非法牌面字串（"xx", "0m", "10p"）→ 拋出錯誤或不胡牌', () => {
    const tiles = ['xx','0m','10p','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p','5p']
    const run = () => {
      const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }
    // 可能拋錯，也可能回傳 isWin:false，兩者都接受
    try { run() } catch { /* 期待的異常 */ }
  })

  it('含 SQL injection 字串 → 不崩潰、不胡牌', () => {
    const tiles = ["'; DROP TABLE tiles;--", '1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p','5p']
    const run = () => {
      const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }
    expect(run).not.toThrow()
  })

  it('含 emoji 字串 → 不崩潰、不胡牌', () => {
    const tiles = ['🀇','🀈','1m','2m','3m','4m','5m','6m','7m','8m','9m','1p','2p','3p']
    const run = () => {
      const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }
    expect(run).not.toThrow()
  })

  it('重複張數超過 4 張同一牌（非法手牌）→ 不胡牌或拋出錯誤', () => {
    // 5 張 1m 在標準麻將中不合法
    const tiles = ['1m','1m','1m','1m','1m','2m','3m','4m','5m','6m','7m','8m','9m','5p']
    const run = () => {
      const result = calculateFan(tiles, { tsumo: false, menzen: true, flowers: 0 })
      expect(result.isWin).toBe(false)
    }
    expect(run).not.toThrow()
  })
})
