import { useEffect, useState } from "react";
import SearchInput from "../components/SearchInput";
import ShowCard from "../components/ShowCard";
import { debounce, fetchShow } from "../lib/fetchfunctions";

export default function Home() {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [checkedShows, setCheckedShows] = useState([]);
 
  console.log(checkedShows);
  

  function handleCheckShow(showId) {
    setCheckedShows((prevCheckedShows) => {
      if (prevCheckedShows.includes(showId)) {
        return prevCheckedShows.filter((id) => id !== showId);
      } else {
        return [...prevCheckedShows, showId];
      }
    });
  }
  useEffect(() => {
    if (searchTerm) {
      fetchShow(searchTerm).then((data) => setShows(data));
    }
  }, [searchTerm]);

  return (
    <div className="min-h-screen">
      {/* <SearchInput /> */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
        }}
        placeholder="Search shows..."
        className="w-full p-2 border border-gray-300 rounded-md mt-4"
      />
      {shows && shows.length === 0 && (
        <p className="p-4 text-blue-100">No shows found. Try another search.</p>
      )}
      {shows && shows.length > 0 && (
        <div className="flex flex-wrap items-start gap-4 p-4 h-92 border overflow-y-auto">
          {shows.map((show) => (
            <ShowCard
              key={show?.show.id}
              id={show?.show.id}
              title={show?.show.name}
              imageUrl={show?.show?.image?.medium}
              handleCheck={handleCheckShow}
              checked={checkedShows.includes(show?.show.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
