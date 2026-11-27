import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const VOLUME_MENSAL = [
  { label: 'Jan', value: 62, total: '2.841' },
  { label: 'Fev', value: 55, total: '2.513' },
  { label: 'Mar', value: 78, total: '3.562' },
  { label: 'Abr', value: 84, total: '3.847' },
  { label: 'Mai', value: 91, total: '4.162' },
  { label: 'Jun', value: 73, total: '3.340' },
]

const CATEGORIAS = [
  { label: 'Hematologia', total: '1.284', delta: '+6,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Bioquímica', total: '987', delta: '+4,7%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Urinálise', total: '643', delta: '+2,1%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Imunologia', total: '421', delta: '+9,3%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
  { label: 'Microbiologia', total: '198', delta: '-1,4%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
]

const REQUISICOES_RECENTES = [
  { id: 'REQ-00892', paciente: 'Fernanda Alves', initials: 'FA', medico: 'Dr. Carlos Mendes', exames: 'Hemograma, Glicose', status: 'Concluída', data: 'Hoje, 08:14' },
  { id: 'REQ-00891', paciente: 'Bruno Santos', initials: 'BS', medico: 'Dra. Ana Beatriz', exames: 'TSH, T4 Livre', status: 'Em Processamento', data: 'Hoje, 07:50' },
  { id: 'REQ-00890', paciente: 'Luiza Carvalho', initials: 'LC', medico: 'Dr. Ricardo Faria', exames: 'Urina Tipo I', status: 'Aguardando Coleta', data: 'Ontem, 17:32' },
  { id: 'REQ-00889', paciente: 'Marcos Ferreira', initials: 'MF', medico: 'Dr. Carlos Mendes', exames: 'PCR, VHS, Ferritina', status: 'Concluída', data: 'Ontem, 14:10' },
  { id: 'REQ-00888', paciente: 'Tatiane Rocha', initials: 'TR', medico: 'Dra. Priscila Lima', exames: 'Cultura de Urina', status: 'Cancelada', data: '25 jun' },
]

function statusClass(status: string) {
  if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Processamento') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Aguardando Coleta') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral do laboratório nos últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Nova Requisição
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Requisições Hoje" value="142" icon="clipboard" accent="brand" trend="up" trendValue="8,4%" />
        <StatsCard title="Pacientes Cadastrados" value="1.847" icon="users" accent="success" trend="up" trendValue="3,2%" />
        <StatsCard title="Exames Concluídos" value="3.521" icon="flask" accent="warning" trend="up" trendValue="11,5%" />
        <StatsCard title="Amostras Coletadas" value="428" icon="droplet" accent="info" trend="down" trendValue="1,8%" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <CardComponent title="Volume de Exames" subtitle="Exames realizados por mês" icon="chart" className="xl:col-span-2">
          <div className="space-y-4">
            {VOLUME_MENSAL.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-16 text-right text-sm font-medium text-heading">{row.total}</span>
              </div>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="Categorias de Exames" subtitle="Top 5 por volume" icon="flask">
          <ul className="space-y-4">
            {CATEGORIAS.map((cat) => (
              <li key={cat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${cat.bg}`}>
                    {cat.label.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">{cat.label}</p>
                    <p className="text-xs text-muted">{cat.total} exames</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${cat.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {cat.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      <CardComponent title="Requisições Recentes" subtitle="Últimas requisições registradas" icon="clipboard">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Médico Solicitante</th>
                <th className="py-3 pr-4 font-medium">Exames</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {REQUISICOES_RECENTES.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.initials}
                      </span>
                      <div>
                        <span className="block text-heading">{row.paciente}</span>
                        <span className="block font-mono text-[10px] text-muted">{row.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.medico}</td>
                  <td className="py-3 pr-4 text-muted">{row.exames}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
