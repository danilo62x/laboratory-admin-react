export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      { label: 'Requisições', icon: 'clipboard', href: '/requisicoes' },
    ],
  },
  {
    title: 'Clínico',
    items: [
      { label: 'Pacientes', icon: 'users', href: '/pacientes' },
      { label: 'Exames', icon: 'flask', href: '/exames' },
      { label: 'Amostras', icon: 'droplet', href: '/amostras' },
      { label: 'Médicos', icon: 'stethoscope', href: '/medicos' },
    ],
  },
  {
    title: 'Comunicação',
    items: [
      { label: 'Mensagens', icon: 'mail', href: '/inbox', badge: '3' },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]
