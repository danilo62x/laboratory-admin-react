import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'MED-001', nome: 'Dr. Carlos Mendes', crm: 'CRM/SP 124.589', especialidade: 'Clínica Geral', email: 'carlos.mendes@clinica.med.br', telefone: '(11) 3344-5566', requisicoes: 48, status: 'Ativo' },
  { id: 'MED-002', nome: 'Dra. Ana Beatriz Costa', crm: 'CRM/RJ 87.234', especialidade: 'Endocrinologia', email: 'ana.beatriz@clinica.med.br', telefone: '(21) 2233-7788', requisicoes: 31, status: 'Ativo' },
  { id: 'MED-003', nome: 'Dr. Ricardo Faria', crm: 'CRM/MG 56.890', especialidade: 'Cardiologia', email: 'ricardo.faria@clinica.med.br', telefone: '(31) 3456-1122', requisicoes: 22, status: 'Ativo' },
  { id: 'MED-004', nome: 'Dra. Priscila Lima', crm: 'CRM/SP 203.441', especialidade: 'Ginecologia', email: 'priscila.lima@clinica.med.br', telefone: '(11) 4567-2233', requisicoes: 19, status: 'Ativo' },
  { id: 'MED-005', nome: 'Dr. Rafael Souza', crm: 'CRM/BA 44.102', especialidade: 'Urologia', email: 'rafael.souza@clinica.med.br', telefone: '(71) 3211-4455', requisicoes: 15, status: 'Ativo' },
  { id: 'MED-006', nome: 'Dra. Mariana Teixeira', crm: 'CRM/CE 78.345', especialidade: 'Pediatria', email: 'mariana.t@clinica.med.br', telefone: '(85) 3344-6677', requisicoes: 27, status: 'Ativo' },
  { id: 'MED-007', nome: 'Dr. Fábio Nascimento', crm: 'CRM/RS 91.677', especialidade: 'Hematologia', email: 'fabio.n@clinica.med.br', telefone: '(51) 3567-8899', requisicoes: 38, status: 'Ativo' },
  { id: 'MED-008', nome: 'Dra. Juliana Prado', crm: 'CRM/PR 65.210', especialidade: 'Nefrologia', email: 'juliana.prado@clinica.med.br', telefone: '(41) 3456-1199', requisicoes: 11, status: 'Inativo' },
]

const ESPECIALIDADES = [
  'Clínica Geral', 'Endocrinologia', 'Cardiologia', 'Ginecologia',
  'Urologia', 'Pediatria', 'Hematologia', 'Nefrologia',
]

function statusClass(status: string) {
  return status === 'Ativo'
    ? 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

export default function MedicosPage() {
  usePageTitle('Médicos')
  const [search, setSearch] = useState('')
  const [espFilter, setEspFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.crm.toLowerCase().includes(search.toLowerCase())) return false
        if (espFilter && r.especialidade !== espFilter) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, espFilter, statusFilter]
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
        <h1 className="text-title-sm font-bold text-heading">Médicos</h1>
        <p className="mt-1 text-sm text-muted">Cadastro de médicos solicitantes e seus vínculos.</p>
      </div>

      <CardComponent
        title="Lista de Médicos"
        subtitle="Busque por nome ou CRM; filtre por especialidade ou status"
        icon="stethoscope"
        toolbar={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nome ou CRM..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={espFilter}
              onChange={(e) => setEspFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todas especialidades</option>
              {ESPECIALIDADES.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
            <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="plus" size={15} /> Cadastrar
            </button>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} médicos</span>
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
              {selected.length} {selected.length === 1 ? 'médico selecionado' : 'médicos selecionados'}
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
                <th className="py-3 pr-4 font-medium">Nome</th>
                <th className="py-3 pr-4 font-medium">CRM</th>
                <th className="py-3 pr-4 font-medium">Especialidade</th>
                <th className="py-3 pr-4 font-medium">E-mail</th>
                <th className="py-3 pr-4 font-medium">Telefone</th>
                <th className="py-3 pr-4 font-medium">Req. (30d)</th>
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
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.replace('Dr. ', '').replace('Dra. ', '').split(' ').slice(0, 2).map((w) => w[0]).join('')}
                      </span>
                      <span className="font-medium text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.crm}</td>
                  <td className="py-3 pr-4 text-muted">{row.especialidade}</td>
                  <td className="py-3 pr-4 text-xs text-muted">{row.email}</td>
                  <td className="py-3 pr-4 text-muted">{row.telefone}</td>
                  <td className="py-3 pr-4">
                    <span className="font-semibold text-heading">{row.requisicoes}</span>
                  </td>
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
                    Nenhum médico encontrado.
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
