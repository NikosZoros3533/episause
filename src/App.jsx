import { Link } from "react-router";

function App() {
  return (
    <div className="min-h-screen">
      <section className="grid grid-cols-1 gap-0 md:grid-cols-2 h-screen">
        <div className="flex flex-col items-start justify-center px-4 py-24 lg:px-20">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-blue-300 md:text-4xl lg:text-5xl">
          Find your mood episodes of your favourite series
          </h1>
          <p className="pr-0 mb-4 text-lg font-semibold text-blue-50/80 tracking-relaxed lg:pr-16">
           Here you can search for episodes based on your current mood and discover new favorites! 
          </p>
          <Link to="/home" className="px-6 py-3 mt-4 text-lg font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-600 cursor-pointer">
            Get Started
          </Link>
        </div>
        <div>
          <img
            src="https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQavW2NsPoRMpRHtA9QrkRartIDbya5GDWj9uAjmtlkC7PSIMKoQ5QJ3k8SnlnKScjniyV7H0Owxjd7-CVxX3BCawy4K-8b0z_h8sEqbi4Rh1nMGhqVWa1RLbUXlW3SzGLnruqO1sjjiw5oeLqri7MtL3HDU.jpg?r=de5"
            alt="3 women looking at a laptop"
            className="object-cover w-full h-64 bg-gray-100 md:h-full"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}

export default App;
