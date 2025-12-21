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
  const [error, setError] = useState("");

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
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-blue-900">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-md border-b border-gray-700 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Episode Finder
          </h1>
        </div>
      </header>

      {/* Search Section */}
      <div className="container mx-auto">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Shows Grid */}
      {shows && shows.length > 0 && (
        <div className="container mx-auto px-6 mb-8">
          <div className="bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 shadow-2xl">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              Search Results ({shows.length} shows)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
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
          </div>
        </div>
      )}

      {/* Selected Shows Counter and Actions */}
      <div className="container mx-auto px-6 mb-8">
        <div className="bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 justify-evenly">
              <div className="bg-blue-600 rounded-full w-12 h-12 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {checkedShows.length}
                </span>
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-200">
                  {checkedShows.length === 0
                    ? "No shows selected"
                    : checkedShows.length === 1
                    ? "1 show selected"
                    : `${checkedShows.length} shows selected`}
                </p>
                {checkedShows.length > 0 && (
                  <p className="text-sm text-gray-400">
                    {checkedShows.map((show) => show.title).join(", ")}
                  </p>
                )}
              </div>
              <input
                type="text"
                className="rounded-xl border-2 border-gray-600 px-2 shadow-lg h-10 bg-gray-800/80 text-white placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 backdrop-blur-sm"
                placeholder="Set the mood..."
              />
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
              <button
                className="flex-1 sm:flex-none px-6 py-3 bg-linear-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-cyan-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95"
                disabled={checkedShows.length === 0}
                onClick={findEpisodesForCheckedShows}
              >
                Get Episodes
              </button>
              <button
                onClick={() => setEpisodes([])}
                className="flex-1 sm:flex-none px-6 py-3 bg-gray-700 text-white font-semibold rounded-xl hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Clear Episodes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
