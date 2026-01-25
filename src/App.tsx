import Sidebar from "@/components/layout/Sidebar"

function App() {
 

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 flex">
      <Sidebar />
      <main className="ml-20 flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-brand-accent">Dev Dashboard</h1>
          <p className="text-slate-500">Welcome back, Zack. Ready to build?</p>          
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-64 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400">
            Project Card Placeholder
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
