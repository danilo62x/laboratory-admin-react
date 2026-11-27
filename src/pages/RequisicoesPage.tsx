import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'REQ-00892', paciente: 'Fernanda Alves', medico: 'Dr. Carlos Mendes', exames: 'Hemograma, Glicose', status: 'Concluída', data: '27/06/2026', urgente: false },
  { id: 'REQ-00891', paciente: 'Bruno Santos', medico: 'Dra. Ana Beatriz', exames: 'TSH, T4 Livre', status: 'Em Processamento', data: '27/06/2026', urgente: true },
  { id: 'REQ-00890', paciente: 'Luiza Carvalho', medico: 'Dr. Ricardo Faria', exames: 'Urina Tipo I', status: 'Aguardando Coleta', data: '26/06/2026', urgente: false },
  { id: 'REQ-00889', paciente: 'Marcos Ferreira', medico: 'Dr. Carlos Mendes', exames: 'PCR, VHS, Ferritina', status: 'Concluída', data: '26/06/2026', urgente: false },
  { id: 'REQ-00888', paciente: 'Tatiane Rocha', medico: 'Dra. Priscila Lima', exames: 'Cultura de Urina', status: 'Cancelada', data: '25/06/2026', urgente: false },
  { id: 'REQ-00887', paciente: 'Diego Oliveira', medico: 'Dr. Rafael Souza', exames: 'Colesterol Total e Frações, Triglicerídeos', status: 'Concluída', data: '25/06/2026', urgente: false },
  { id: 'REQ-00886', paciente: 'Isabela Nunes', medico: 'Dra. Ana Beatriz', exames: 'Beta-HCG Quantitativo', status: 'Em Processamento', data: '24/06/2026', urgente: true },
  { id: 'REQ-00885', paciente: 'Rodrigo Pimentel', medico: 'Dr. Carlos Mendes', exames: 'Creatinina, Ureia', status: 'Concluída', data: '24/06/2026', urgente: false },
  { id: 'REQ-00884', paciente: 'Camila Freitas', medico: 'Dr. Ricardo Faria', exames: 'Hemograma Completo', status: 'Aguardando Coleta', data: '23/06/2026', urgente: false },
  { id: 'REQ-00883', paciente: 'Eduardo Lima', medico: 'Dr. Rafael Souza', exames: 'Sódio, Potássio, Cloro', status: 'Concluída', data: '23/06/2026', urgente: false },
]

const STATUS_OPTIONS = ['Concluída', 'Em Processamento', 'Aguardando Coleta', 'Cancelada']

function statusClass(status: string) {
  if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Processamento') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Aguardando Coleta') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function RequisicoesPage() {
  usePageTitle('Requisições')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.paciente.toLowerCase().includes(search.toLowerCase()) && !r.id.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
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
        <h1 className="text-title-sm font-bold text-heading">Requisições</h1>
        <p className="mt-1 text-sm text-muted">Gerencie as requisições de exames laboratoriais.</p>
      </div>

      <CardComponent
        title="Lista de Requisições"
        subtitle="Filtre por status ou busque por paciente / código"
        icon="clipboard"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Paciente ou código..."
                className="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos os status</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="plus" size={15} /> Nova
            </button>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} requisições</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'requisição selecionada' : 'requisições selecionadas'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Cancelar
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
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Médico Solicitante</th>
                <th className="py-3 pr-4 font-medium">Exames</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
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
                  <td className="py-3 pr-4">
                    <span className="font-mono text-xs text-muted">{row.id}</span>
                    {row.urgente && (
                      <span className="ml-1.5 inline-flex items-center rounded-full bg-error-50 px-1.5 py-0.5 text-[10px] font-semibold text-error-600 dark:bg-error-500/15 dark:text-error-400">
                        URGENTE
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.paciente}</td>
                  <td className="py-3 pr-4 text-muted">{row.medico}</td>
                  <td className="py-3 pr-4 max-w-[180px] truncate text-muted" title={row.exames}>{row.exames}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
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
                  <td colSpan={8} className="py-8 text-center text-sm text-muted">
                    Nenhuma requisição encontrada.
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
