import { useState } from 'react';
import { ChevronDown, LayoutDashboard, Moon, ShieldCheck, Sun } from 'lucide-react';

export type UserProfile = {
  id: string;
  name: string;
  role: 'admin' | 'customer';
  plan: string;
  avatar: string;
};

type NavbarProps = {
  users: UserProfile[];
  selectedUserId: string;
  user: UserProfile;
  isDarkMode: boolean;
  onDarkModeChange: (enabled: boolean) => void;
  onUserChange: (userId: string) => void;
  onAdminClick: () => void;
};

export default function Navbar({
  users,
  selectedUserId,
  user,
  isDarkMode,
  onDarkModeChange,
  onUserChange,
  onAdminClick
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isMelCadano = user.name === 'Mel Cadano';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 transition-colors dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-teal-600 text-sm font-bold text-white">
          PH
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">
            Playground Hub
          </p>
          <h1 className="text-lg font-bold text-slate-950 dark:text-white">Microfrontend Container</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="hidden items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          Demo user
          <select
            value={selectedUserId}
            className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-teal-900"
            onChange={(event) => {
              onUserChange(event.target.value);
              setIsOpen(false);
            }}
          >
            {users.map((availableUser) => (
              <option key={availableUser.id} value={availableUser.id}>
                {availableUser.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
          onClick={() => onDarkModeChange(!isDarkMode)}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
        </button>

        <div className="relative">
          <button
            type="button"
            className="flex h-11 items-center gap-3 rounded-md border border-slate-200 bg-white px-3 text-left shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-800"
            onClick={() => setIsOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-haspopup="menu"
          >
            <img src={user.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
              <p className="text-xs capitalize text-slate-500 dark:text-slate-400">{user.plan}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
          </button>

          {isOpen ? (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-72 overflow-hidden rounded-md border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                <div className="mt-1 flex items-center gap-1.5 text-xs font-medium capitalize text-teal-700 dark:text-teal-300">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {user.role} · {user.plan}
                </div>
              </div>
              <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800 md:hidden">
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Demo user
                </label>
                <select
                  value={selectedUserId}
                  className="mt-2 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  onChange={(event) => {
                    onUserChange(event.target.value);
                    setIsOpen(false);
                  }}
                >
                  {users.map((availableUser) => (
                    <option key={availableUser.id} value={availableUser.id}>
                      {availableUser.name}
                    </option>
                  ))}
                </select>
              </div>
              {isMelCadano ? (
                <button
                  type="button"
                  role="menuitem"
                  className="flex w-full items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-800 dark:text-slate-200 dark:hover:bg-teal-950 dark:hover:text-teal-200"
                  onClick={() => {
                    onAdminClick();
                    setIsOpen(false);
                  }}
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Admin Dashboard
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
