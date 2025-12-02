
import React from 'react'
import { IExtension, ICommand } from 'keyerext'

export default class CalculatorExtension implements IExtension {
  store?: any;

  preview(input: string): React.ReactElement | null {
    // 只处理以等号结尾的表达式
    if (!input || !input.endsWith('=')) {
      return null
    }
    try {
      const expression = input.slice(0, -1).trim()
      if (!expression) {
        return null
      }
      const result = this.calculate(expression)
      if (result === null) {
        return null
      }
      return (
        <div
          style={{
            padding: '12px 16px',
            fontSize: '32px',
            fontWeight: 500,
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            borderRadius: '8px',
            marginBottom: '8px'
          }}
        >
          {result}
        </div>
      )
    } catch (e) {
      return null
    }
  }

  run(_name: string): React.ReactElement | null {
    // 计算器插件无二级面板，直接返回 null
    return null
  }

  private calculate(expression: string): number | null {
    try {
      // 清理表达式，只保留数字、运算符和小数点
      const sanitized = expression.replace(/[^0-9+\-*/.() ]/g, '')
      if (!sanitized || sanitized !== expression) {
        return null
      }
      // 使用 Function 构造函数安全地计算表达式
      const result = new Function('return ' + sanitized)()
      if (typeof result === 'number' && !isNaN(result) && isFinite(result)) {
        return Math.round(result * 10000000000) / 10000000000
      }
      return null
    } catch (e) {
      return null
    }
  }
}
