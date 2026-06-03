import { Check, X } from 'lucide-react';
import { useEffect } from 'react';
import type { UserProfile } from './Navbar';

type MimicUserModalProps = {
  users: UserProfile[];
  selectedUserId: string;
  onSelect: (userId: string) => void;
  onClose: () => void;
};

export default function MimicUserModal({ users, selectedUserId, onSelect, onClose }: MimicUserModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mimic-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 id="mimic-modal-title" className="text-base font-semibold text-slate-900 dark:text-white">
              Mimic User
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Select a user to mimic their session and permissions
            </p>
          </div>
          <button
            type="button"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {users.map((user) => {
            const isSelected = user.id === selectedUserId;

            return (
              <li key={user.id}>
                <button
                  type="button"
                  className={[
                    'flex w-full items-center gap-4 px-6 py-4 text-left transition',
                    isSelected
                      ? 'bg-teal-50 dark:bg-teal-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  ].join(' ')}
                  onClick={() => {
                    onSelect(user.id);
                    onClose();
                  }}
                >
                  <img src={user.avatar} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p
                      className={[
                        'text-sm font-semibold',
                        isSelected ? 'text-teal-800 dark:text-teal-200' : 'text-slate-900 dark:text-white'
                      ].join(' ')}
                    >
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {user.role}
                    </span>
                    {isSelected && <Check className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
