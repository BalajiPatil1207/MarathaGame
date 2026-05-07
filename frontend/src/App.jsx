function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-5xl font-bold text-blue-400 mb-4 animate-bounce">
        Maratha Game
      </h1>
      <p className="text-xl text-slate-400 max-w-md text-center">
        Your MERN project is initialized with React, Tailwind CSS v4, and a structured backend.
      </p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 transition-colors">
          <h2 className="text-xl font-semibold mb-2">Frontend</h2>
          <p className="text-sm text-slate-400">React + Vite + Tailwind</p>
        </div>
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-green-500 transition-colors">
          <h2 className="text-xl font-semibold mb-2">Backend</h2>
          <p className="text-sm text-slate-400">Node + Express + MongoDB</p>
        </div>
      </div>
    </div>
  )
}

export default App
