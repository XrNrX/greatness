import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ArmyListState, ListEntry } from '../types'
import { getUnitById } from '../data/catalog'

const STORAGE_KEY = 'wh40k-army-builder-v1'

function randomId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

const defaultState = (factionId: string): ArmyListState => ({
  name: 'New strike force',
  factionId,
  pointsLimit: 2000,
  entries: [],
})

export function useArmyList(initialFactionId: string) {
  const [state, setState] = useState<ArmyListState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as ArmyListState
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.entries)) {
          return parsed
        }
      }
    } catch {
      /* ignore */
    }
    return defaultState(initialFactionId)
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const totalPoints = useMemo(() => {
    let sum = 0
    for (const e of state.entries) {
      const u = getUnitById(e.unitId)
      if (u) sum += u.points * e.quantity
    }
    return sum
  }, [state.entries])

  const setName = useCallback((name: string) => {
    setState((s) => ({ ...s, name }))
  }, [])

  const setFactionId = useCallback((factionId: string) => {
    setState((s) => ({ ...s, factionId, entries: [] }))
  }, [])

  const setPointsLimit = useCallback((pointsLimit: number) => {
    setState((s) => ({ ...s, pointsLimit: Math.max(0, Math.min(50_000, pointsLimit)) }))
  }, [])

  const addUnit = useCallback((unitId: string) => {
    setState((s) => {
      const u = getUnitById(unitId)
      if (!u || u.factionId !== s.factionId) return s
      if (u.maxPerArmy != null) {
        const current = s.entries
          .filter((e) => e.unitId === unitId)
          .reduce((acc, e) => acc + e.quantity, 0)
        if (current >= u.maxPerArmy) return s
      }
      const existing = s.entries.find((e) => e.unitId === unitId)
      if (existing) {
        const nextQty = existing.quantity + 1
        if (u.maxPerArmy != null && nextQty > u.maxPerArmy) return s
        return {
          ...s,
          entries: s.entries.map((e) =>
            e.id === existing.id ? { ...e, quantity: nextQty } : e,
          ),
        }
      }
      const entry: ListEntry = { id: randomId(), unitId, quantity: 1 }
      return { ...s, entries: [...s.entries, entry] }
    })
  }, [])

  const setEntryQuantity = useCallback((entryId: string, quantity: number) => {
    const q = Math.max(0, Math.min(99, Math.floor(quantity)))
    setState((s) => {
      const entry = s.entries.find((e) => e.id === entryId)
      if (!entry) return s
      const u = getUnitById(entry.unitId)
      if (u?.maxPerArmy != null && q > u.maxPerArmy) return s
      if (q === 0) {
        return { ...s, entries: s.entries.filter((e) => e.id !== entryId) }
      }
      return {
        ...s,
        entries: s.entries.map((e) => (e.id === entryId ? { ...e, quantity: q } : e)),
      }
    })
  }, [])

  const removeEntry = useCallback((entryId: string) => {
    setState((s) => ({ ...s, entries: s.entries.filter((e) => e.id !== entryId) }))
  }, [])

  const clearList = useCallback(() => {
    setState((s) => ({ ...s, entries: [] }))
  }, [])

  const importJson = useCallback((json: string) => {
    const parsed = JSON.parse(json) as ArmyListState
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.entries)) {
      throw new Error('Invalid army file')
    }
    setState({
      name: typeof parsed.name === 'string' ? parsed.name : 'Imported list',
      factionId: typeof parsed.factionId === 'string' ? parsed.factionId : initialFactionId,
      pointsLimit:
        typeof parsed.pointsLimit === 'number' && Number.isFinite(parsed.pointsLimit)
          ? parsed.pointsLimit
          : 2000,
      entries: parsed.entries.filter(
        (e): e is ListEntry =>
          e &&
          typeof e === 'object' &&
          typeof e.id === 'string' &&
          typeof e.unitId === 'string' &&
          typeof e.quantity === 'number',
      ),
    })
  }, [initialFactionId])

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state])

  const resetStorage = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setState(defaultState(initialFactionId))
  }, [initialFactionId])

  return {
    state,
    totalPoints,
    setName,
    setFactionId,
    setPointsLimit,
    addUnit,
    setEntryQuantity,
    removeEntry,
    clearList,
    importJson,
    exportJson,
    resetStorage,
  }
}
