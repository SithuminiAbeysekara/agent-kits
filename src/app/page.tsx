export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 font-sans bg-white text-black">
      <main className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-4xl font-bold tracking-tight">Agent KITS</h1>
        
        <p className="text-xl text-gray-600 leading-relaxed">
          AI visibility & audit platform for ecommerce brands.
        </p>
        
        <div className="flex gap-4 justify-center">
          <button className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
            Get Started
          </button>
          <button className="px-6 py-2 border border-black rounded-md hover:bg-gray-50 transition-colors">
            Learn More
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left border-t border-gray-100 pt-8">
          <div>
            <h2 className="font-semibold text-lg">Visibility Audit</h2>
            <p className="text-gray-500 mt-1">Check how your brand appears in AI results.</p>
          </div>
          <div>
            <h2 className="font-semibold text-lg">Optimization</h2>
            <p className="text-gray-500 mt-1">Improve your discovery rate in LLMs.</p>
          </div>
        </div>
      </main>

      <footer className="mt-24 text-gray-400 text-sm">
        © 2026 Agent KITS. All rights reserved.
      </footer>
    </div>
  );
}
