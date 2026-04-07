import { useMemo, useRef, useState } from 'react'
import {
  factions,
  getFaction,
  getUnitById,
  getUnitsForFaction,
} from './data/catalog'
import { useArmyList } from './hooks/useArmyList'
import './App.css'

function App() {
  const firstFaction = factions[0]?.id ?? 'astartes'
  const {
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
  } = useArmyList(firstFaction)

  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<'all' | 'HQ' | 'Battleline' | 'Other'>('all')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const faction = getFaction(state.factionId)
  const catalogUnits = useMemo(
    () => getUnitsForFaction(state.factionId),
    [state.factionId],
  )

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase()
    return catalogUnits.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false
      if (!q) return true
      return u.name.toLowerCase().includes(q)
    })
  }, [catalogUnits, search, roleFilter])

  const overLimit = totalPoints > state.pointsLimit
  const remaining = state.pointsLimit - totalPoints

  const downloadList = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${state.name.replace(/\s+/g, '-').slice(0, 40) || 'army'}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const onImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      importJson(text)
    } catch {
      alert('Could not import that file. Use a JSON export from this app.')
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand">
          <span className="header-mark" aria-hidden />
          <div>
            <h1 className="header-title">Strike force roster</h1>
            <p className="header-sub">
              Warhammer 40,000 list builder — demo data; add your own units in{' '}
              <code className="inline-code">src/data/catalog.ts</code>
            </p>
          </div>
        </div>
        <div className="header-meta">
          <label className="field-label">
            List name
            <input
              className="input"
              value={state.name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name your force"
            />
          </label>
          <label className="field-label">
            Faction
            <select
              className="select"
              value={state.factionId}
              onChange={(e) => setFactionId(e.target.value)}
            >
              {factions.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Points limit
            <input
              className="input input-narrow"
              type="number"
              min={0}
              max={50000}
              value={state.pointsLimit}
              onChange={(e) => setPointsLimit(Number(e.target.value))}
            />
          </label>
        </div>
      </header>

      {faction && (
        <p className="faction-tagline">
          <strong>{faction.name}</strong> — {faction.tagline}
        </p>
      )}

      <div className="points-bar" role="status">
        <div className="points-bar-inner">
          <span className="points-total">
            <span className="points-value">{totalPoints}</span>
            <span className="points-sep"> / </span>
            <span>{state.pointsLimit}</span>
            <span className="points-label"> pts</span>
          </span>
          <span className={overLimit ? 'points-remaining over' : 'points-remaining'}>
            {overLimit ? `${Math.abs(remaining)} pts over` : `${remaining} pts remaining`}
          </span>
        </div>
        <div
          className="points-fill-track"
          aria-hidden
          style={{
            ['--fill' as string]: `${Math.min(100, (totalPoints / Math.max(1, state.pointsLimit)) * 100)}%`,
          }}
        />
      </div>

      <main className="layout">
        <section className="panel catalog" aria-labelledby="catalog-heading">
          <div className="panel-head">
            <h2 id="catalog-heading">Armoury</h2>
            <div className="catalog-tools">
              <input
                className="input"
                type="search"
                placeholder="Search units…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search units"
              />
              <select
                className="select select-compact"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
                aria-label="Filter by role"
              >
                <option value="all">All roles</option>
                <option value="HQ">HQ</option>
                <option value="Battleline">Battleline</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <ul className="unit-grid">
            {filteredCatalog.map((u) => (
              <li key={u.id}>
                <button type="button" className="unit-card" onClick={() => addUnit(u.id)}>
                  <span className="unit-role">{u.role}</span>
                  <span className="unit-name">{u.name}</span>
                  <span className="unit-points">{u.points} pts</span>
                </button>
              </li>
            ))}
          </ul>
          {filteredCatalog.length === 0 && (
            <p className="empty-hint">No units match your filters.</p>
          )}
        </section>

        <section className="panel roster" aria-labelledby="roster-heading">
          <div className="panel-head roster-head">
            <h2 id="roster-heading">Roster</h2>
            <div className="roster-actions">
              <button type="button" className="btn btn-ghost" onClick={clearList}>
                Clear
              </button>
              <button type="button" className="btn" onClick={downloadList}>
                Export JSON
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                Import JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={onImportFile}
              />
            </div>
          </div>
          {state.entries.length === 0 ? (
            <p className="empty-hint">
              Add units from the armoury. Your list saves automatically in this browser.
            </p>
          ) : (
            <ul className="roster-list">
              {state.entries.map((entry) => {
                const u = getUnitById(entry.unitId)
                if (!u) return null
                const line = u.points * entry.quantity
                return (
                  <li key={entry.id} className="roster-row">
                    <div className="roster-info">
                      <span className="roster-role">{u.role}</span>
                      <span className="roster-name">{u.name}</span>
                    </div>
                    <div className="roster-controls">
                      <label className="qty">
                        <span className="sr-only">Quantity</span>
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={entry.quantity}
                          onChange={(e) =>
                            setEntryQuantity(entry.id, Number(e.target.value))
                          }
                        />
                      </label>
                      <span className="roster-line-pts">{line} pts</span>
                      <button
                        type="button"
                        className="btn-icon"
                        onClick={() => removeEntry(entry.id)}
                        aria-label={`Remove ${u.name}`}
                      >
                        ×
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>
          Fan project — not affiliated with Games Workshop. Use current publications for
          matched play; this app does not validate detachments, enhancements, or mission rules.
        </p>
      </footer>
    </div>
  )
}

export default App
