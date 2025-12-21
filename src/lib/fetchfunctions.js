export async function fetchShow(term) {
  return fetch(
    `https://api.tvmaze.com/search/shows?q=${term}`
  ).then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  });
}

export async function fetchShowById(id) {
  return fetch(`https://api.tvmaze.com/shows/${id}`).then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  });
}

export async function fetchEpisodesByShowId(id) {
  return fetch(`https://api.tvmaze.com/shows/${id}/episodes`).then(
    (response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    }
  );
}

export function debounce(func, timeout = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
}
