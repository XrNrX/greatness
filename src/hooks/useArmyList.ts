import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ArmyListState, ListEntry, RulesEdition } from '../types'
import { getUnitById } from '../data/catalog'
import { getDetachmentsForFaction } from '../data/rulesContext'

const STORAGE_KEY = 'wh40k-army-builder-v2'

function randomId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

function firstDetachmentId(factionId: string): string {
  return getDetachmentsForFaction(factionId)[0]?.id ?? ''
}

function defaultState(factionId: string): ArmyListState {
  return {
    name: 'New strike force',
    factionId,
    rulesEdition: '10th',
    detachmentId: firstDetachmentId(factionId),
    pointsLimit: 2000,
    entries: [],
  }
}

function normalizeArmyState(
  raw: unknown,
  initialFactionId: string,
): ArmyListState | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  if (!Array.isArray(o.entries)) return null

  const factionId =
    typeof o.factionId === 'string' ? o.factionId : initialFactionId
  const detachments = getDetachmentsForFaction(factionId)
  let detachmentId =
    typeof o.detachmentId === 'string' ? o.detachmentId : firstDetachmentId(factionId)
  if (!detachments.some((d) => d.id === detachmentId)) {
    detachmentId = firstDetachmentId(factionId)
  }

  const rulesEdition: RulesEdition =
    o.rulesEdition === '10th' ? '10th' : '10th'

  const entries = (o.entries as unknown[]).filter(
    (e): e is ListEntry =>
      e != null &&
      typeof e === 'object' &&
      typeof (e as ListEntry).id === 'string' &&
      typeof (e as ListEntry).unitId === 'string' &&
      typeof (e as ListEntry).quantity === 'number',
  )

  return {
    name: typeof o.name === 'string' ? o.name : 'New strike force',
    factionId,
    rulesEdition,
    detachmentId,
    pointsLimit:
      typeof o.pointsLimit === 'number' && Number.isFinite(o.pointsLimit)
        ? o.pointsLimit
        : 2000,
    entries,
  }
}

/** Migrate v1 saves (no rulesEdition / detachmentId). */
function loadFromStorage(initialFactionId: string): ArmyListState {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY)
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as unknown
      const n = normalizeArmyState(parsed, initialFactionId)
      if (n) return n
    }
    const legacyKey = 'wh40k-army-builder-v1'
    const rawV1 = localStorage.getItem(legacyKey)
    if (rawV1) {
      const parsed = JSON.parse(rawV1) as unknown
      const n = normalizeArmyState(parsed, initialFactionId)
      if (n) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(n))
        } catch {
          /* ignore */
        }
        return n
      }
    }
  } catch {
    /* ignore */
  }
  return defaultState(initialFactionId)
}

export function useArmyList(initialFactionId: string) {
  const [state, setState] = useState<ArmyListState>(() =>
    loadFromStorage(initialFactionId),
  )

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
    setState((s) => ({
      ...s,
      factionId,
      detachmentId: firstDetachmentId(factionId),
      entries: [],
    }))
  }, [])

  const setDetachmentId = useCallback((detachmentId: string) => {
    setState((s) => ({ ...s, detachmentId }))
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

  const importJson = useCallback(
    (json: string) => {
      const parsed = JSON.parse(json) as unknown
      const n = normalizeArmyState(parsed, initialFactionId)
      if (!n) throw new Error('Invalid army file')
      setState(n)
    },
    [initialFactionId],
  )

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state])

  const resetStorage = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem('wh40k-army-builder-v1')
    setState(defaultState(initialFactionId))
  }, [initialFactionId])

  return {
    state,
    totalPoints,
    setName,
    setFactionId,
    setDetachmentId,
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
