export default function ShowCard({
  id,
  title,
  imageUrl,
  handleCheck,
  checked
}) {

  return (
    <label className="relative block cursor-pointer" aria-label="Select show">
      <input
        type="checkbox"
        className="peer sr-only"
        aria-hidden="false"
        checked={checked}
        onChange={() => handleCheck({id,title,imageUrl})}
      />
  {/* Tick mark in top-right when checked */}
      <div className="absolute right-2 top-2 hidden peer-checked:flex items-center justify-center w-7 h-7 bg-white rounded-full text-green-600 shadow">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="aspect-square peer-checked:ring-2 peer-checked:ring-blue-400">
        <img
          src={imageUrl}
          className="object-cover object-top w-35 h-35"
          alt={title}
          loading="lazy"
        />
      </div>
      <h1 className="mt-2 text-center text-lg font-semibold truncate w-35">{title}</h1>
    </label>
  );
}
