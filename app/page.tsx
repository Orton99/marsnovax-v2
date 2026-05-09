export default function MarsNovax() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-8">
      <div className="text-center max-w-4xl">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <span className="text-black text-4xl font-bold">M</span>
          </div>
        </div>

        <h1 className="text-7xl font-bold tracking-tighter mb-6">
          MarsNovax
        </h1>
        
        <p className="text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto">
          The future of AI-powered learning and empire building.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#" 
            className="px-10 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-zinc-200 transition"
          >
            Get Started Free
          </a>
          <a 
            href="#" 
            className="px-10 py-4 border border-white rounded-full font-semibold text-lg hover:bg-white hover:text-black transition"
          >
            Watch Demo
          </a>
        </div>
      </div>

      <div className="mt-24 text-sm text-zinc-500">
        Built with Next.js + Supabase • Deployed on Vercel
      </div>
    </main>
  );
}