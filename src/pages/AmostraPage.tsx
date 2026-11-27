import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'AMO-00341', tipo: 'Sangue', tubo: 'EDTA (Roxo)', paciente: 'Fernanda Alves', requisicao: 'REQ-00892', coletado: '27/06/2026 07:30', tecnico: 'Carla Andrade', status: 'Processada', volume: '5 mL' },
  { id: 'AMO-00340', tipo: 'Sangue', tubo: 'Seco (Vermelho)', paciente: 'Bruno Santos', requisicao: 'REQ-00891', coletado: '27/06/2026 07:15', tecnico: 'João Vitor', status: 'Em Análise', volume: '8 mL' },
  { id: 'AMO-00339', tipo: 'Urina', tubo: 'Frasco estéril', paciente: 'Luiza Carvalho', requisicao: 'REQ-00890', coletado: '27/06/2026 08:00', tecnico: 'Carla Andrade', status: 'Coletada', volume: '15 mL' },
  { id: 'AMO-00338', tipo: 'Sangue', tubo: 'Citrato (Azul)', paciente: 'Marcos Ferreira', requisicao: 'REQ-00889', coletado: '26/06/2026 14:10', tecnico: 'Maria Lúcia', status: 'Processada', volume: '4.5 mL' },
  { id: 'AMO-00337', tipo: 'Urina', tubo: 'Frasco estéril', paciente: 'Tatiane Rocha', requisicao: 'REQ-00888', coletado: '25/06/2026 09:45', tecnico: 'João Vitor', status: 'Descartada', volume: '20 mL' },
  { id: 'AMO-00336', tipo: 'Sangue', tubo: 'Fluoreto (Cinza)', paciente: 'Diego Oliveira', requisicao: 'REQ-00887', coletado: '25/06/2026 08:20', tecnico: 'Carla Andrade', status: 'Processada', volume: '2 mL' },
  { id: 'AMO-00335', tipo: 'Sangue', tubo: 'EDTA (Roxo)', paciente: 'Isabela Nunes', requisicao: 'REQ-00886', coletado: '24/06/2026 10:30', tecnico: 'Maria Lúcia', status: 'Em Análise', volume: '5 mL' },
  { id: 'AMO-00334', tipo: 'Sangue', tubo: 'Seco (Vermelho)', paciente: 'Rodrigo Pimentel', requisicao: 'REQ-00885', coletado: '24/06/2026 07:55', tecnico: 'João Vitor', status: 'Processada', volume: '8 mL' },
  { id: 'AMO-00333', tipo: 'Sangue', tubo: 'EDTA (Roxo)', paciente: 'Camila Freitas', requisicao: 'REQ-00884', coletado: '23/06/2026 08:40', tecnico: 'Carla Andrade', status: 'Coletada', volume: '5 mL' },
  { id: 'AMO-00332', tipo: 'Sangue', tubo: 'Seco (Vermelho)', paciente: 'Eduardo Lima', requisicao: 'REQ-00883', coletado: '23/06/2026 07:00', tecnico: 'Maria Lúcia', status: 'Processada', volume: '10 mL' },
]

const TIPOS = ['Sangue', 'Urina', 'Fezes', 'Secreção', 'Líquor']

function statusClass(status: string) {
  if (status === 'Processada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Análise') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Coletada') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

function tipoClass(tipo: string) {
  const map: Record<string, string> = {
    'Sangue': 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400',
    'Urina': 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
    'Fezes': 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    'Secreção': 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500',
    'Líquor': 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
  }
  return map[tipo] ?? 'bg-gray-100 text-gray-600'
}

export default function AmostraPage() {
  usePageTitle('Amostras')
  const [search, setSearch] = useState('')
  const [tipoFilter, setTipoFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.id.toLowerCase().includes(search.toLowerCase()) && !r.paciente.toLowerCase().includes(search.toLowerCase())) return false
        if (tipoFilter && r.tipo !== tipoFilter) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, tipoFilter, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))

  function toggleAll() {
    if (allSelected) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-title-sm font-bold text-heading">Amostras</h1>
        <p className="mt-1 text-sm text-muted">Controle de coleta e rastreabilidade de amostras biológicas.</p>
      </div>

      <CardComponent
        title="Rastreio de Amostras"
        subtitle="Filtre por tipo ou status; busque por código ou paciente"
        icon="droplet"
        toolbar={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Código ou paciente..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={tipoFilter}
              onChange={(e) => setTipoFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos os tipos</option>
              {TIPOS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos status</option>
              <option value="Coletada">Coletada</option>
              <option value="Em Análise">Em Análise</option>
              <option value="Processada">Processada</option>
              <option value="Descartada">Descartada</option>
            </select>
            <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="plus" size={15} /> Registrar
            </button>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} amostras</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'amostra selecionada' : 'amostras selecionadas'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Descartar
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  />
                </th>
                <th className="py-3 pr-4 font-medium">Código</th>
                <th className="py-3 pr-4 font-medium">Tipo</th>
                <th className="py-3 pr-4 font-medium">Tubo/Container</th>
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Requisição</th>
                <th className="py-3 pr-4 font-medium">Volume</th>
                <th className="py-3 pr-4 font-medium">Coletado em</th>
                <th className="py-3 pr-4 font-medium">Técnico</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(row.id)}
                      onChange={() => toggleRow(row.id)}
                      className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                    />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.id}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${tipoClass(row.tipo)}`}>
                      {row.tipo}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs text-muted">{row.tubo}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.paciente}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.requisicao}</td>
                  <td className="py-3 pr-4 text-muted">{row.volume}</td>
                  <td className="py-3 pr-4 text-xs text-muted">{row.coletado}</td>
                  <td className="py-3 pr-4 text-muted">{row.tecnico}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                        <IconBase name="trash" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-sm text-muted">
                    Nenhuma amostra encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
