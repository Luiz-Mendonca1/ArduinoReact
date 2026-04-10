export default function Footer() {
  return (
    <footer className="w-full py-10 bg-gray-900 text-gray-400 mt-auto border-t border-gray-800">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4">
        
        <div className="text-center">
          <p className="text-white font-semibold">ArduinoInfos</p>
          <p className="text-sm">© 2026 - Todos os direitos reservados.</p>
        </div>

        <div className="flex gap-6 items-center">
          <a 
            href="https://github.com/Luiz-Mendonca1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors bg-gray-800 px-4 py-2 rounded-full border border-gray-700"
          >
            <span>Meu GitHub</span>
          </a>
        </div>

      </div>
    </footer>
  );
}