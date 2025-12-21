import { Link } from "react-router";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900">
      <section className="grid grid-cols-1 gap-0 md:grid-cols-2 h-screen">
        <div className="flex flex-col items-start justify-center px-6 py-24 lg:px-20 bg-gradient-to-r from-gray-900/80 to-transparent">
          <h1 className="mb-8 text-5xl font-extrabold leading-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent md:text-6xl lg:text-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            Find your mood episodes of your favourite series
          </h1>
          <p className="pr-0 mb-8 text-xl text-gray-300 leading-relaxed lg:pr-16 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Here you can search for episodes based on your current mood and discover new favorites! 
          </p>
          <Link 
            to="/home" 
            className="group relative px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
          </Link>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-gray-900/20 to-gray-900/80 z-10"></div>
          <img
            src="https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQavW2NsPoRMpRHtA9QrkRartIDbya5GDWj9uAjmtlkC7PSIMKoQ5QJ3k8SnlnKScjniyV7H0Owxjd7-CVxX3BCawy4K-8b0z_h8sEqbi4Rh1nMGhqVWa1RLbUXlW3SzGLnruqO1sjjiw5oeLqri7MtL3HDU.jpg?r=de5"
            alt="3 women looking at a laptop"
            className="object-cover w-full h-64 md:h-full brightness-75"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}

export default App;
