import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fa] flex flex-col">
      <div className={`transition-all duration-1000 flex-1 flex flex-col ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Header */}
  <header className="pt-16 pb-4 text-center">
          <div className="container mx-auto px-4">
            <h1 className="modern-title">Networking Helper</h1>
            <p className="modern-subtitle max-w-2xl mx-auto">
              Your AI-powered assistant for LinkedIn networking. Get expert guidance, troubleshooting help, and networking solutions to grow your professional connections.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 pb-8 flex-1">
          <div className="max-w-4xl mx-auto modern-section">
            {/* Chat Container */}
            <div className="flex justify-center mb-10 pt-10">
              <iframe
                src="https://chat.lindy.ai/embedded/lindyEmbed/761ac37c-91fc-4d09-aa9f-f6cb8fe83e83"
                style={{ border: 'none', borderRadius: '1rem', width: '100%', maxWidth: 600, minHeight: 520, boxShadow: '0 4px 24px 0 rgba(30,34,90,0.08)', marginBottom: '2.5rem' }}
                title="Networking Helper AI Assistant"
                className="rounded-xl bg-white"
                height="520"
                allow="clipboard-write"
              />
            </div>

            {/* Features Section */}
            <div className="flex flex-col items-center gap-6 pt-16 pb-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                <div className="flex flex-col items-center text-center gap-2 p-6 bg-white rounded-xl shadow-sm border border-[#ececec] hover:shadow-md transition-all">
                  <span className="text-4xl mb-2">🤝</span>
                  <h3 className="text-lg font-bold text-[#18181b] mb-1">Connect Instantly</h3>
                  <p className="text-[#555] text-base leading-relaxed">Break the ice and start meaningful LinkedIn conversations with ease.</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2 p-6 bg-white rounded-xl shadow-sm border border-[#ececec] hover:shadow-md transition-all">
                  <span className="text-4xl mb-2">⚡️</span>
                  <h3 className="text-lg font-bold text-[#18181b] mb-1">Get Answers Fast</h3>
                  <p className="text-[#555] text-base leading-relaxed">AI-powered tips, message ideas, and troubleshooting—right when you need them.</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2 p-6 bg-white rounded-xl shadow-sm border border-[#ececec] hover:shadow-md transition-all">
                  <span className="text-4xl mb-2">🌟</span>
                  <h3 className="text-lg font-bold text-[#18181b] mb-1">Stand Out</h3>
                  <p className="text-[#555] text-base leading-relaxed">Level up your LinkedIn networking and make a lasting impression.</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="modern-footer text-center">
          <div className="container mx-auto px-4">
            Powered by AI • Built for Networking Professionals
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
