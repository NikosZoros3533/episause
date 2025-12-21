import { useEffect, useState, useRef } from "react";
import SearchInput from "../components/SearchInput";
import ShowCard from "../components/ShowCard";
import {
  debounce,
  fetchEpisodesByShowId,
  fetchShow,
} from "../lib/fetchfunctions";

export default function Home() {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [checkedShows, setCheckedShows] = useState([]);
  const [episodes, setEpisodes] = useState([]);

  console.log(`Shows ${shows.length}`);
  console.log(`Search Term: ${searchTerm}`);
  console.log(`Checked Shows: ${checkedShows}`);

  function handleCheckShow(show) {
    setCheckedShows((prevCheckedShows) => {
      const exists = prevCheckedShows.some((s) => s.id === show.id);
      if (exists) {
        return prevCheckedShows.filter((s) => s.id !== show.id);
      } else {
        return [...prevCheckedShows, show];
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

  function findEpisodesForCheckedShows() {
    setEpisodes([]); // Clear previous episodes
    checkedShows.forEach(async (show) => {
      fetchEpisodesByShowId(show.id)
        .then((data) => {
          const finalEpisodes = data.map((episode) => ({
            id: episode?.id,
            name: episode?.name,
            summary: episode?.summary,
            season: episode?.season,
            number: episode?.number,
            showTitle: episode?._links?.show?.name,

          }));
          setEpisodes((prevEpisodes) => [...prevEpisodes, ...finalEpisodes]);
        })
        .catch((err) => {
          console.error(
            `Failed to fetch episodes for show ID ${show.id}:`,
            err
          );
        });
    });
  }
console.log(episodes);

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
        <div className="flex flex-wrap  gap-4 p-4 h-92 border-b border-x overflow-y-auto bg-zinc-800">
          {shows.map((show) => (
            <ShowCard
              key={show?.show.id}
              id={show?.show.id}
              title={show?.show.name}
              imageUrl={show?.show?.image?.medium}
              handleCheck={handleCheckShow}
              checked={checkedShows.some((s) => s.id === show?.show.id)}
            />
          ))}
        </div>
      )}
      <div className="ml-4">
        <span className="text-blue-600">{checkedShows.length}</span> shows
        checked
      </div>
      <div>{checkedShows.map((show) => `${show.title}:${show.id}`).join(", ")}</div>
      <button
        className="m-4 p-2 bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-700 disabled:opacity-50"
        disabled={checkedShows.length === 0}
        onClick={findEpisodesForCheckedShows}
      >
        Get Episodes for Checked Shows
      </button>
      <button onClick={() => setEpisodes([])}>Clear Episodes</button>
    </div>
  );
}
