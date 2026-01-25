import * as Tooltip from '@radix-ui/react-tooltip';

import { Code2, GraduationCap, LayoutDashboard, Settings, Terminal } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Projects', href: '#' },
  { icon: Code2, label: 'UI Playground', href: '#' },
  { icon: GraduationCap, label: 'Learning Queue', href: '#' },
  { icon: Terminal, label: 'Local Dev', href: '#' },
];

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-20 flex flex-col items-center py-8 bg-white/10 dark:bg-slate-900/50 backdrop-blur-xl border-r border-white/20 dark:border-slate-800 transition-colors">
      <div className="mb-10 text-brand-accent">
        <div className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center">
          <Code2 />
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-6">
        <Tooltip.Provider delayDuration={200}>
          {navItems.map((item) => (
            <Tooltip.Root key={item.label}>
              <Tooltip.Trigger asChild>
                <a
                  href={item.href}
                  className="p-3 rounded-xl text-slate-500 hover:text-brand-accent hover:bg-white/10 dark:hover:bg-slate-800 transition-all group"
                >
                  <item.icon size={24} className="group-hover:scale-110 transition-transform" />
                </a>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  side="right"
                  sideOffset={10}
                  className="px-3 py-1.5 bg-slate-900 text-white text-xs rounded shadow-lg"
                >
                  {item.label}
                  <Tooltip.Arrow className="fill-slate-900" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          ))}
        </Tooltip.Provider>
      </nav>

      <div className="mt-auto">
        <button className="p-3 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
          <Settings size={24} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
