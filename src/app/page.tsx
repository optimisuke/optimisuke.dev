import FlockingSketch from "@/components/FlockingSketch";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <FlockingSketch />

      <main className="flex-1 flex items-center justify-center z-10">
        <div className="text-center">
          <h1 className="text-6xl font-thin text-white mb-4 tracking-wide">
            Naosuke Ito
          </h1>
          <p className="text-2xl text-gray-300 font-light mb-2">
            @Optimisuke
          </p>
          <p className="text-xl text-gray-400 font-light mb-8">
            Engineer
          </p>
          
          <div className="flex flex-col gap-1 items-center">
            <a 
              href="https://x.com/optimisuke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors text-base font-light"
            >
              X
            </a>
            <a 
              href="https://github.com/optimisuke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors text-base font-light"
            >
              GitHub
            </a>
            <a 
              href="https://zenn.dev/optimisuke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors text-base font-light"
            >
              Zenn
            </a>
            <a 
              href="https://qiita.com/optimisuke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors text-base font-light"
            >
              Qiita
            </a>
            <a 
              href="https://speakerdeck.com/optimisuke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors text-base font-light"
            >
              Speaker Deck
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
