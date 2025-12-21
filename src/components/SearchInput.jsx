export default function SearchInput({value,onChange}) {
  return (
    <div className="mx-auto max-w-2xl p-6">
      <div>
        <div className="group relative">
          <input
            type="text"
            id="example9"
            className="block w-full rounded-xl border-2 border-gray-600 px-12 py-4 shadow-lg h-14 bg-gray-800/80 text-white text-lg placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 backdrop-blur-sm"
            placeholder="Search for TV shows..."
            value={value}
            onChange={onChange}
            autoComplete="off"
            
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-6 w-6 text-gray-400 group-focus-within:text-blue-400 transition-colors duration-300"
            >
              <path
                fillRule="evenodd"
                d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
