import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'EXA-001', codigo: 'HEM-001', nome: 'Hemograma Completo', categoria: 'Hematologia', prazo: '4h', valor: 'R$ 45,00', metodologia: 'Automação + Lâmina', status: 'Disponível' },
  { id: 'EXA-002', codigo: 'BIO-012', nome: 'Glicose em Jejum', categoria: 'Bioquímica', prazo: '2h', valor: 'R$ 18,00', metodologia: 'Enzimático colorimétrico', status: 'Disponível' },
  { id: 'EXA-003', codigo: 'BIO-034', nome: 'Colesterol Total e Frações', categoria: 'Bioquímica', prazo: '4h', valor: 'R$ 52,00', metodologia: 'Enzimático colorimétrico', status: 'Disponível' },
  { id: 'EXA-004', codigo: 'HOR-007', nome: 'TSH (Hormônio Tireoestimulante)', categoria: 'Imunologia', prazo: '6h', valor: 'R$ 78,00', metodologia: 'Quimioluminescência', status: 'Disponível' },
  { id: 'EXA-005', codigo: 'HOR-008', nome: 'T4 Livre', categoria: 'Imunologia', prazo: '6h', valor: 'R$ 65,00', metodologia: 'Quimioluminescência', status: 'Disponível' },
  { id: 'EXA-006', codigo: 'URI-001', nome: 'Urina Tipo I (EAS)', categoria: 'Urinálise', prazo: '2h', valor: 'R$ 22,00', metodologia: 'Físico-química + microscopia', status: 'Disponível' },
  { id: 'EXA-007', codigo: 'MIC-003', nome: 'Cultura de Urina com Antibiograma', categoria: 'Microbiologia', prazo: '72h', valor: 'R$ 110,00', metodologia: 'Cultura aeróbia', status: 'Em Análise' },
  { id: 'EXA-008', codigo: 'BIO-056', nome: 'Creatinina', categoria: 'Bioquímica', prazo: '2h', valor: 'R$ 20,00', metodologia: 'Cinético Jaffé', status: 'Disponível' },
  { id: 'EXA-009', codigo: 'HEM-011', nome: 'PCR (Proteína C Reativa)', categoria: 'Hematologia', prazo: '4h', valor: 'R$ 38,00', metodologia: 'Nefelometria', status: 'Disponível' },
  { id: 'EXA-010', codigo: 'IMU-021', nome: 'Beta-HCG Quantitativo', categoria: 'Imunologia', prazo: '4h', valor: 'R$ 92,00', metodologia: 'Quimioluminescência', status: 'Em Análise' },
  { id: 'EXA-011', codigo: 'BIO-078', nome: 'Triglicerídeos', categoria: 'Bioquímica', prazo: '4h', valor: 'R$ 25,00', metodologia: 'Enzimático colorimétrico', status: 'Disponível' },
  { id: 'EXA-012', codigo: 'MIC-009', nome: 'Cultura de Fezes', categoria: 'Microbiologia', prazo: '96h', valor: 'R$ 88,00', metodologia: 'Cultura aeróbia/anaeróbia', status: 'Suspenso' },
]

const CATEGORIAS = ['Hematologia', 'Bioquímica', 'Urinálise', 'Imunologia', 'Microbiologia']

function statusClass(status: string) {
  if (status === 'Disponível') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Análise') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

function categoriaClass(cat: string) {
  const map: Record<string, string> = {
    'Hematologia': 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
    'Bioquímica': 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500',
    'Urinálise': 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
    'Imunologia': 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500',
    'Microbiologia': 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
  }
  return map[cat] ?? 'bg-gray-100 text-gray-600'
}

export default function ExamesPage() {
  usePageTitle('Exames')
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.codigo.toLowerCase().includes(search.toLowerCase())) return false
        if (catFilter && r.categoria !== catFilter) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, catFilter, statusFilter]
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
        <h1 className="text-title-sm font-bold text-heading">Exames</h1>
        <p className="mt-1 text-sm text-muted">Catálogo de exames laboratoriais disponíveis.</p>
      </div>

      <CardComponent
        title="Catálogo de Exames"
        subtitle="Busque por nome ou código; filtre por categoria ou status"
        icon="flask"
        toolbar={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nome ou código..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todas categorias</option>
              {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos status</option>
              <option value="Disponível">Disponível</option>
              <option value="Em Análise">Em Análise</option>
              <option value="Suspenso">Suspenso</option>
            </select>
            <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="plus" size={15} /> Adicionar
            </button>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} exames</span>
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
              {selected.length} {selected.length === 1 ? 'exame selecionado' : 'exames selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Excluir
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
                <th className="py-3 pr-4 font-medium">Nome do Exame</th>
                <th className="py-3 pr-4 font-medium">Categoria</th>
                <th className="py-3 pr-4 font-medium">Metodologia</th>
                <th className="py-3 pr-4 font-medium">Prazo</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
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
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.codigo}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.nome}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${categoriaClass(row.categoria)}`}>
                      {row.categoria}
                    </span>
                  </td>
                  <td className="py-3 pr-4 max-w-[160px] truncate text-muted text-xs" title={row.metodologia}>{row.metodologia}</td>
                  <td className="py-3 pr-4 text-muted">{row.prazo}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.valor}</td>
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
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">
                    Nenhum exame encontrado.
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
