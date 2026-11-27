import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'PAC-0148', nome: 'Fernanda Alves', cpf: '321.654.987-00', dataNasc: '12/03/1985', sexo: 'F', telefone: '(11) 98872-3341', email: 'fernanda.alves@email.com', ultimaReq: '27/06/2026', status: 'Ativo' },
  { id: 'PAC-0147', nome: 'Bruno Santos', cpf: '547.123.698-10', dataNasc: '07/09/1992', sexo: 'M', telefone: '(21) 97754-9981', email: 'b.santos@email.com', ultimaReq: '27/06/2026', status: 'Ativo' },
  { id: 'PAC-0146', nome: 'Luiza Carvalho', cpf: '894.321.056-77', dataNasc: '29/11/1978', sexo: 'F', telefone: '(31) 99123-4456', email: 'luiza.c@email.com', ultimaReq: '26/06/2026', status: 'Ativo' },
  { id: 'PAC-0145', nome: 'Marcos Ferreira', cpf: '102.547.839-54', dataNasc: '15/06/1965', sexo: 'M', telefone: '(51) 98001-7723', email: 'marcos.f@email.com', ultimaReq: '26/06/2026', status: 'Ativo' },
  { id: 'PAC-0144', nome: 'Tatiane Rocha', cpf: '765.489.201-33', dataNasc: '03/04/1990', sexo: 'F', telefone: '(41) 97234-8812', email: 'tatiane.r@email.com', ultimaReq: '25/06/2026', status: 'Inativo' },
  { id: 'PAC-0143', nome: 'Diego Oliveira', cpf: '239.871.056-20', dataNasc: '22/08/1988', sexo: 'M', telefone: '(11) 96600-1123', email: 'diego.o@email.com', ultimaReq: '25/06/2026', status: 'Ativo' },
  { id: 'PAC-0142', nome: 'Isabela Nunes', cpf: '671.023.548-91', dataNasc: '10/01/1996', sexo: 'F', telefone: '(85) 98812-6634', email: 'isa.nunes@email.com', ultimaReq: '24/06/2026', status: 'Ativo' },
  { id: 'PAC-0141', nome: 'Rodrigo Pimentel', cpf: '483.920.167-65', dataNasc: '17/07/1971', sexo: 'M', telefone: '(71) 97001-5543', email: 'rodrigo.p@email.com', ultimaReq: '24/06/2026', status: 'Ativo' },
  { id: 'PAC-0140', nome: 'Camila Freitas', cpf: '390.654.812-47', dataNasc: '05/12/2001', sexo: 'F', telefone: '(47) 98234-7712', email: 'camila.f@email.com', ultimaReq: '23/06/2026', status: 'Ativo' },
  { id: 'PAC-0139', nome: 'Eduardo Lima', cpf: '156.748.923-08', dataNasc: '30/10/1955', sexo: 'M', telefone: '(62) 98890-3321', email: 'eduardo.lima@email.com', ultimaReq: '23/06/2026', status: 'Ativo' },
]

function statusClass(status: string) {
  return status === 'Ativo'
    ? 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

export default function PacientesPage() {
  usePageTitle('Pacientes')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.cpf.includes(search)) return false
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
        <h1 className="text-title-sm font-bold text-heading">Pacientes</h1>
        <p className="mt-1 text-sm text-muted">Cadastro e histórico de pacientes atendidos.</p>
      </div>

      <CardComponent
        title="Lista de Pacientes"
        subtitle="Busque por nome ou CPF"
        icon="users"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nome ou CPF..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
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
            <span>Mostrando {filtered.length} de {ROWS.length} pacientes</span>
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
              {selected.length} {selected.length === 1 ? 'paciente selecionado' : 'pacientes selecionados'}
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
                <th className="py-3 pr-4 font-medium">ID</th>
                <th className="py-3 pr-4 font-medium">Nome</th>
                <th className="py-3 pr-4 font-medium">CPF</th>
                <th className="py-3 pr-4 font-medium">Nasc.</th>
                <th className="py-3 pr-4 font-medium">Sexo</th>
                <th className="py-3 pr-4 font-medium">Telefone</th>
                <th className="py-3 pr-4 font-medium">Última Req.</th>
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
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                      </span>
                      <div>
                        <p className="font-medium text-heading">{row.nome}</p>
                        <p className="text-[11px] text-muted">{row.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs">{row.cpf}</td>
                  <td className="py-3 pr-4 text-muted">{row.dataNasc}</td>
                  <td className="py-3 pr-4 text-muted">{row.sexo}</td>
                  <td className="py-3 pr-4 text-muted">{row.telefone}</td>
                  <td className="py-3 pr-4 text-muted">{row.ultimaReq}</td>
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
                  <td colSpan={10} className="py-8 text-center text-sm text-muted">
                    Nenhum paciente encontrado.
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
