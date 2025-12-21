export default function ShowCard({
  id,
  title,
  imageUrl,
  handleCheck,
  checked
}) {

  return (
    <label className="relative block cursor-pointer group" aria-label="Select show">
      <input
        type="checkbox"
        className="peer sr-only"
        aria-hidden="false"
        checked={checked}
        onChange={() => handleCheck({id,title,imageUrl})}
      />
      {/* Tick mark in top-right when checked */}
      <div className="absolute right-2 top-2 z-10 hidden peer-checked:flex items-center justify-center w-8 h-8 bg-white rounded-full text-green-600 shadow-lg ring-2 ring-green-500 transition-all duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="aspect-[2/3] overflow-hidden rounded-lg shadow-lg peer-checked:ring-4 peer-checked:ring-blue-500 transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105">
        <img
          src={imageUrl}
          className="object-cover object-top w-full h-full transition-transform duration-300 group-hover:scale-110"
          alt={title}
          loading="lazy"
        />
      </div>
      <h2 className="mt-3 text-center text-base font-bold text-gray-200 truncate w-full px-1 group-hover:text-blue-400 transition-colors duration-300">{title}</h2>
    </label>
  );
}
