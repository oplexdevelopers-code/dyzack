import { createContext, useContext, useState, type ReactNode } from 'react'

export type Currency = 'USD' | 'GBP'

interface CurrencyCtx {
  currency: Currency
  setCurrency: (c: Currency) => void
  symbol: string
}

const Ctx = createContext<CurrencyCtx>({ currency: 'GBP', setCurrency: () => {}, symbol: '£' })

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem('dyzack-currency')
      return saved === 'USD' || saved === 'GBP' ? saved : 'GBP'
    } catch {
      return 'GBP'
    }
  })
  const setCurrency = (c: Currency) => {
    setCurrencyState(c)
    try { localStorage.setItem('dyzack-currency', c) } catch { /* private mode */ }
  }
  return (
    <Ctx.Provider value={{ currency, setCurrency, symbol: currency === 'USD' ? '$' : '£' }}>
      {children}
    </Ctx.Provider>
  )
}

// ponytail: hook lives beside its provider; only costs a full reload on HMR of this file
// eslint-disable-next-line react-refresh/only-export-components
export function useCurrency() {
  return useContext(Ctx)
}
