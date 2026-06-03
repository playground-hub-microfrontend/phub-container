import { Bot, CreditCard, Sprout, type LucideIcon } from 'lucide-react';

export type RemoteRoute = 'subscription' | 'macro' | 'secret-garden' | 'admin';

type SidebarProps = {
  activeRoute: RemoteRoute;
  availableRoutes: RemoteRoute[];
  onNavigate: (route: RemoteRoute) => void;
};

const navItems: Array<{ label: string; route: RemoteRoute; icon: LucideIcon }> = [
  { label: 'Subscription', route: 'subscription', icon: CreditCard },
  { label: 'Macro Ultimate', route: 'macro', icon: Bot },
  { label: 'Secret Garden', route: 'secret-garden', icon: Sprout }
];

export default function Sidebar({ activeRoute, availableRoutes, onNavigate }: SidebarProps) {
  const visibleItems = navItems.filter((item) => availableRoutes.includes(item.route));

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 transition-colors dark:border-slate-800 dark:bg-slate-900 md:block">
      <nav className="space-y-2" aria-label="Primary navigation">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.route;

          return (
            <button
              key={item.route}
              type="button"
              className={[
                'flex h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-semibold transition',
                isActive
                  ? 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-200 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-800'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              ].join(' ')}
              onClick={() => onNavigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
