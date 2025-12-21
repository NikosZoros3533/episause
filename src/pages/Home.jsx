import { useEffect, useState, useRef } from "react";
import SearchInput from "../components/SearchInput";
import ShowCard from "../components/ShowCard";
import { debounce, fetchShow } from "../lib/fetchfunctions";

export default function Home() {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [checkedShows, setCheckedShows] = useState([]);

  console.log(`Shows ${shows.length}`);
  console.log(`Search Term: ${searchTerm}`);
  console.log(`Checked Shows: ${checkedShows}`);
  
  
  
  function handleCheckShow(showId) {
    setCheckedShows((prevCheckedShows) => {
      if (prevCheckedShows.includes(showId)) {
        return prevCheckedShows.filter((id) => id !== showId);
      } else {
        return [...prevCheckedShows, showId];
      }
    });
  }

  // Debounced fetch logic
  const debouncedFetch = useRef(
    debounce(async (term) => {
      try {
        const data = await fetchShow(term);
        setShows(data);
      } catch (err) {
        setError("Failed to fetch shows. Please try again.");
        setShows([]);
      }
    }, 400)
  );

  useEffect(() => {
    if (searchTerm.length >= 2) {
      debouncedFetch.current(searchTerm);
    } else {
      debouncedFetch.current.cancel?.();
      setShows([]);
    }
    // Cancel debounce on unmount
    return () => {
      debouncedFetch.current.cancel && debouncedFetch.current.cancel();
    };
  }, [searchTerm]);

  return (
    <div className="min-h-screen">
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {shows && shows.length > 0 && (
        <div className="flex flex-wrap  gap-4 p-4 h-92 border-b border-x overflow-y-auto">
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
      <div>{checkedShows.length} shows checked</div>
      <div>{checkedShows.join(", ")}</div>
    </div>
  );
}
