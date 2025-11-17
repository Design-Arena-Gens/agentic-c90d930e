import Link from 'next/link'
import { DiagnosticPlanner } from '@/components/diagnostic-planner'
import {
  auditChecklist,
  objectionTemplates,
  remediationTimeline,
  resourceLibrary,
  rootCauses,
  trustSignals,
} from '@/lib/content'

export default function Home() {
  return (
    <main className="relative mx-auto flex max-w-6xl flex-col gap-20 px-4 pb-24 pt-24 md:px-8 lg:px-12">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-primary-900/40 p-8 shadow-2xl shadow-slate-950/60 md:p-16">
        <div className="absolute -top-32 right-10 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-primary-400/20 blur-2xl" />
        <div className="relative flex flex-col gap-8">
          <p className="text-sm font-semibold uppercase tracking-[0.5em] text-primary-200">
            Merchant Center Expert
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Resolva reprovações por deturpação com processo claro, evidências
            sólidas e comunicação estratégica.
          </h1>
          <p className="max-w-2xl text-lg text-slate-200 md:text-xl">
            Domine as políticas do Google Merchant Center, identifique os
            gatilhos da suspensão e apresente um plano de remediação convincente
            em dias, não semanas. Use o guia como playbook com checklists,
            templates e cronograma completo.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <a
              href="#diagnostico-rapido"
              className="rounded-full bg-primary-500 px-6 py-3 text-slate-950 transition hover:bg-primary-400"
            >
              Começar diagnóstico imediato
            </a>
            <a
              href="#checklists"
              className="rounded-full border border-white/20 px-6 py-3 text-slate-200 transition hover:border-primary-300 hover:text-primary-100"
            >
              Ver plano completo de aprovação
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              'Checklist aprofundado para 4 frentes críticas.',
              'Templates de comunicação revisados pelo suporte.',
              'Linha do tempo de remediação pronta para o time.',
            ].map((item) => (
              <div
                key={item}
                className="glass-panel flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200"
              >
                <span className="flex h-2.5 w-2.5 flex-none rounded-full bg-primary-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DiagnosticPlanner />

      <section
        id="causas"
        className="space-y-10 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl shadow-slate-950/50 md:p-14"
      >
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-200">
            Raízes da deturpação
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Principais vetores avaliados pelo Google
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Ataque sempre a causa raiz. Combine esta lista com os sinais do
            painel de diagnóstico e valide evidências antes de reabrir a conta.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {rootCauses.map((cause) => (
            <article
              key={cause.id}
              className="glass-panel flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div>
                <h3 className="text-2xl font-semibold text-white">
                  {cause.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {cause.description}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-100">
                  Sinais de alerta
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {cause.signals.map((signal) => (
                    <li key={signal} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-300" />
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-100">
                  Correções sugeridas
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {cause.fixes.map((fix) => (
                    <li key={fix} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-200" />
                      <span>{fix}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="cronograma"
        className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-900/20 to-primary-900/40 p-8 shadow-xl shadow-slate-950/40 md:grid-cols-[0.9fr_1.1fr] md:p-14"
      >
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-200">
            Linha do tempo
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Plano de remediação em 4 fases
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Use como ritual diário com o time. Cada fase tem entregáveis
            objetivos para apresentar ao suporte do Google e à diretoria.
          </p>
        </div>
        <div className="space-y-6">
          {remediationTimeline.map((phase) => (
            <div
              key={phase.phase}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-100">
                {phase.phase}
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                {phase.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {phase.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2 text-slate-200"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-400" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        id="checklists"
        className="space-y-10 rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-slate-950/50 md:p-14"
      >
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-200">
            Checklist funcional
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Auditoria ponta a ponta antes de reabrir a conta
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Complete cada bloco com evidências documentadas e delegue donos
            claros. Compartilhe o avanço em um documento colaborativo.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {auditChecklist.map((check) => (
            <article
              key={check.title}
              className="glass-panel flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-semibold text-white">
                {check.title}
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                {check.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 flex-none rounded-full bg-primary-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        id="confianca"
        className="grid gap-10 rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl shadow-slate-950/40 md:grid-cols-[0.7fr_1.3fr] md:p-14"
      >
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-200">
            Sinais de confiança
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Prove legitimidade em cada página
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Adicione esses elementos em páginas estratégicas (Home, Sobre, FAQ,
            Checkout). Eles demonstram transparência e reduzem risco percebido.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {trustSignals.map((signal) => (
            <div
              key={signal.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200 transition hover:border-primary-500/40 hover:bg-primary-500/10"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-100">
                {signal.category}
              </p>
              <p className="mt-2 text-base text-white">{signal.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="templates"
        className="space-y-10 rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl shadow-slate-950/40 md:p-14"
      >
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-200">
            Comunicação com o suporte
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Templates para reabertura e follow-up
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Personalize os campos entre chaves com fatos verificáveis. Sempre
            inclua anexos (PDFs, prints, contratos) e responda ao suporte em
            até 24h.
          </p>
        </header>
        <div className="space-y-8">
          {objectionTemplates.map((template) => (
            <article
              key={template.title}
              className="glass-panel space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-semibold text-white">
                {template.title}
              </h3>
              <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/80 p-5 text-sm leading-relaxed text-slate-100">
                <code>{template.body}</code>
              </pre>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-100">
                  Boas práticas
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {template.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-300" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="biblioteca"
        className="space-y-8 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl shadow-slate-950/40 md:p-14"
      >
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-200">
            Biblioteca de referência
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Fontes oficiais e ferramentas úteis
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Consulte diretamente os materiais oficiais para embasar suas
            respostas e decisões.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {resourceLibrary.map((resource) => (
            <Link
              key={resource.url}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200 transition hover:border-primary-400/40 hover:bg-primary-500/10"
            >
              <p className="text-lg font-semibold text-white">{resource.title}</p>
              <p className="mt-2 text-sm text-slate-300">
                {resource.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-sm text-slate-400 md:p-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>
            Este guia é baseado nas políticas públicas do Google Merchant Center
            e em boas práticas de operações de e-commerce no Brasil.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#diagnostico-rapido"
              className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-wide text-slate-200 transition hover:border-primary-400/40 hover:text-primary-100"
            >
              Voltar ao topo
            </a>
            <Link
              href="https://support.google.com/merchants/contactflow"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950 transition hover:bg-primary-400"
            >
              Abrir chamado oficial
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
