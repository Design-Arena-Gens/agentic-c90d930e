'use client'

import { useMemo, useState } from 'react'
import { rootCauses } from '@/lib/content'

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

export const DiagnosticPlanner = () => {
  const [selectedSignals, setSelectedSignals] = useState<string[]>([])

  const signalOptions = useMemo(() => {
    const unique = new Map<string, string>()
    rootCauses.forEach((cause) => {
      cause.signals.forEach((signal) => {
        const id = slugify(signal)
        if (!unique.has(id)) {
          unique.set(id, signal)
        }
      })
    })
    return Array.from(unique, ([id, label]) => ({ id, label }))
  }, [])

  const toggleSignal = (id: string) => {
    setSelectedSignals((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const selectedSet = useMemo(() => new Set(selectedSignals), [selectedSignals])

  const prioritizedCauses = useMemo(() => {
    if (selectedSignals.length === 0) {
      return []
    }

    return rootCauses
      .map((cause) => {
        const matches = cause.signals.filter((signal) =>
          selectedSet.has(slugify(signal))
        )
        const confidence =
          selectedSignals.length === 0
            ? 0
            : Math.round((matches.length / selectedSignals.length) * 100)
        return {
          ...cause,
          matches,
          confidence,
        }
      })
      .filter((cause) => cause.matches.length > 0)
      .sort((a, b) => b.confidence - a.confidence || b.matches.length - a.matches.length)
  }, [selectedSignals, selectedSet])

  return (
    <section
      id="diagnostico-rapido"
      className="glass-panel relative isolate flex flex-col gap-10 p-8 md:p-12"
    >
      <div className="absolute inset-x-12 -top-12 hidden h-24 rounded-full bg-primary-500/20 blur-3xl md:block" />
      <header className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary-200">
          Diagnóstico em segundos
        </p>
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Quais sinais de deturpação você está vendo?
        </h2>
        <p className="text-base text-slate-300 md:text-lg">
          Marque os sintomas observados na reprovação do Merchant Center para
          receber o plano de ação recomendado. Os temas são organizados conforme
          as políticas oficiais de deturpação do Google.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-wide text-primary-100">
            Sintomas identificados
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {signalOptions.map((signal) => (
              <button
                key={signal.id}
                type="button"
                onClick={() => toggleSignal(signal.id)}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                  selectedSet.has(signal.id)
                    ? 'border-primary-400/80 bg-primary-500/20 text-primary-100 shadow-inner shadow-primary-500/20'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:border-primary-400/30 hover:bg-primary-500/10 hover:text-primary-50'
                }`}
              >
                {signal.label}
              </button>
            ))}
          </div>
          {selectedSignals.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedSignals([])}
              className="text-sm text-slate-400 hover:text-primary-200"
            >
              Limpar seleção
            </button>
          )}
        </div>

        <aside className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/50">
          <p className="text-sm font-medium uppercase tracking-wide text-primary-100">
            Resultado
          </p>
          {selectedSignals.length === 0 ? (
            <div className="space-y-4 text-sm text-slate-300">
              <p>
                Selecione pelo menos um sintoma para ver as causas prováveis e
                as ações sugeridas. Combine a análise com os relatórios de
                diagnóstico no Merchant Center (&ldquo;Produtos &gt; Diagnóstico&rdquo;).
              </p>
              <p>
                Dica: comece pelos itens classificados como &ldquo;Alta prioridade&rdquo; no
                painel do Merchant.
              </p>
            </div>
          ) : prioritizedCauses.length === 0 ? (
            <div className="space-y-4 text-sm text-slate-300">
              <p>
                Os sinais selecionados não correspondem a causas comuns de
                deturpação. Revise o texto exato do motivo de reprovação ou
                selecione outros indicadores.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {prioritizedCauses.map((cause) => (
                <div
                  key={cause.id}
                  className="rounded-xl border border-primary-500/30 bg-primary-500/10 p-4 text-sm text-slate-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary-100">
                        Confiança {cause.confidence}%
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {cause.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{cause.description}</p>
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-200">
                      Ações recomendadas
                    </p>
                    <ul className="mt-2 space-y-2">
                      {cause.fixes.slice(0, 3).map((fix) => (
                        <li
                          key={fix}
                          className="flex items-start gap-2 text-sm text-slate-200"
                        >
                          <span className="mt-1 h-2 w-2 rounded-full bg-primary-300" />
                          <span>{fix}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
