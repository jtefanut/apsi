import { PortalLayout } from '@/components/portal-layout'
import { t, type Locale } from '@/lib/translations'

const DEMO_LOCALE: Locale = 'ro'

const DEMO_USER = {
  name: 'Ion Popescu',
  role: 'client',
  isAdmin: false,
  isOperator: false,
  isClient: true,
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalLayout locale={DEMO_LOCALE} user={DEMO_USER} title={t(DEMO_LOCALE, 'portal.dashboard')} activeSection="client">
      {children}
    </PortalLayout>
  )
}
