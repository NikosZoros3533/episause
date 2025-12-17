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
        onChange={() => handleCheck(id)}
      />

      <div className="aspect-square peer-checked:ring-2 peer-checked:ring-blue-400">
        <img
          src={imageUrl}
          className="object-cover object-top w-35 h-35"
          alt={title}
          loading="lazy"
        />
      </div>
    </label>
  );
}
