import { Bot, ChevronLeft, ChevronRight, CreditCard, Sprout, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

export type RemoteRoute = 'subscription' | 'macro' | 'secret-garden' | 'admin';

type SidebarProps = {
  activeRoute: RemoteRoute;
  availableRoutes: RemoteRoute[];
  onNavigate: (route: RemoteRoute) => void;
};

const topItems: Array<{ label: string; route: RemoteRoute; icon: LucideIcon }> = [
  { label: 'Home', route: 'subscription', icon: CreditCard }
];

const appItems: Array<{ label: string; route: RemoteRoute; icon: LucideIcon }> = [
  { label: 'Macro Ultimate', route: 'macro', icon: Bot },
  { label: 'Secret Garden', route: 'secret-garden', icon: Sprout }
];

function NavButton({
  item,
  isActive,
  isCollapsed,
  onNavigate
}: {
  item: { label: string; route: RemoteRoute; icon: LucideIcon };
  isActive: boolean;
  isCollapsed: boolean;
  onNavigate: (route: RemoteRoute) => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      title={isCollapsed ? item.label : undefined}
      className={[
        'flex h-11 w-full items-center rounded-md text-sm font-semibold transition',
        isCollapsed ? 'justify-center' : 'gap-3 px-3',
        isActive
          ? 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-200 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-800'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
      ].join(' ')}
      onClick={() => onNavigate(item.route)}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {!isCollapsed && item.label}
    </button>
  );
}

export default function Sidebar({ activeRoute, availableRoutes, onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const visibleTop = topItems.filter((item) => availableRoutes.includes(item.route));
  const visibleApps = appItems.filter((item) => availableRoutes.includes(item.route));

  return (
    <aside
      className={[
        'hidden shrink-0 border-r border-slate-200 bg-white transition-all duration-200 dark:border-slate-800 dark:bg-slate-900 md:flex md:flex-col',
        isCollapsed ? 'w-14' : 'w-64'
      ].join(' ')}
    >
      <nav className="flex-1 space-y-1 p-2" aria-label="Primary navigation">
        {visibleTop.map((item) => (
          <NavButton
            key={item.route}
            item={item}
            isActive={activeRoute === item.route}
            isCollapsed={isCollapsed}
            onNavigate={onNavigate}
          />
        ))}

        {isCollapsed ? (
          <div className="my-2 border-t border-slate-200 dark:border-slate-800" />
        ) : (
          <div className="flex items-center gap-2 px-1 py-2">
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Applications
            </span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>
        )}

        {visibleApps.map((item) => (
          <NavButton
            key={item.route}
            item={item}
            isActive={activeRoute === item.route}
            isCollapsed={isCollapsed}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
      <div className="border-t border-slate-200 p-2 dark:border-slate-800">
        <button
          type="button"
          className={[
            'flex h-9 w-full items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300',
            isCollapsed ? 'justify-center' : 'gap-2 px-3'
          ].join(' ')}
          onClick={() => setIsCollapsed((v) => !v)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
