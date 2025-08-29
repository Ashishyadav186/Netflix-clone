/*import React, { useEffect, useState } from "react";
import axios from "./axios";
import "./Row.css"; // make sure this file exists

const base_Url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  // keep track of those movies or you can say the way to write  and variables in react and movies is a vairable and inside of useState we give an inital value but here we are initializing it by giving an empty array
  // a piece of code which runs based on a specific conditio

  useEffect(() => {
    // if [] run once if the row loads and then dont run again

    async function fetchData() {
      // we are using it inside useEffect thts why
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData(); // thats how we call it async func
  }, [fetchUrl]);
  // koi vairable bahar ka use kroge useeffect k andar to usko[] iske andar likhna pdega and here fetchurl is outside of the block in 4 line
  // run once when the row loads

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row_posters">
        {movies.map(
          (
            movie // map is gonna go through that array
          ) => (
            <img
              key={movie.id}
              className="row_poster"
              src={${base_Url}${movie.poster_path}}
              alt={movie.name}
            />
          )
        )}
      </div>
    </div>
  );
}

export default Row;
*/
/*
import React, { useEffect, useState } from "react";
import axios from "./axios";
import "./Row.css";

const base_Url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl }) {
  // movies is initialized as an empty array, which is good.
  const [movies, setMovies] = useState([]);

  // useEffect runs when the component mounts and whenever fetchUrl changes.
  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(fetchUrl);
        // The fix is here: we use optional chaining (?.) to safely access results.
        // The nullish coalescing operator (??) ensures that if results is undefined or null, we use an empty array [] instead.
        setMovies(request.data?.results ?? []);
      } catch (error) {
        // You can add better error handling here, like showing a message to the user.
        console.error("Failed to fetch movie data:", error);
        setMovies([]);
      }
    }
    fetchData();
  }, [fetchUrl]); // fetchUrl is a dependency, so the effect re-runs if it changes.

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className="row_poster"
            src={${base_Url}${movie.poster_path}}
            alt={movie.name}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
*/
/*
import React, { useEffect, useState } from "react";
import axios from "./axios";
import "./Row.css";
import YouTube from "react-youtube";
import movieTrailer from "movie-trailer";

const base_Url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow }) {
  // movies is initialized as an empty array, which is good.
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  // useEffect runs when the component mounts and whenever fetchUrl changes.
  // a snippet of code which runs on a specific condition
  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      // The fix is here: we use optional chaining (?.) to safely access results.
      // The nullish coalescing operator (??) ensures that if results is undefined or null, we use an empty array [] instead.
      setMovies(request.data?.results ?? []);
      //setMovies(request.data.results);
      // return request;
    }
    fetchData();
  }, [fetchUrl]); // fetchUrl is a dependency, so the effect re-runs if it changes.
  const opts = {
    height: "390",
    width: "100%",
    playervars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 1,
    },
  };
  const handleClick = (movie) => {
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(movie?.name || "")
        .then((url) => {
          // https://www.youtube.com/watch?v=XtMThy80KqU&banana=5
          const urlParams = new URLSearchParams(new URL(url).search);
          urlParams.get("v");
        })
        .catch((error) => console.log(error));
    }
  };
  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            onClick={handleClick(movie)}
            className={'row_poster $ {isLargeRow && "row_posterLarge"}'}
            src={`${base_Url}${
              isLargeRow ? movie.poster_path : movie.backdrop_path
            }`}
            alt={movie.name}
          />
        ))}
      </div>
      {trailerUrl && <YouTube videoId={trailerUrl} opts={opts} />}
    </div>
  );
}

export default Row;
*/
// Row.js

// Row.js
/*
import React, { useEffect, useState } from "react";
import axios from "./axios";
import "./Row.css";
import YouTube from "react-youtube";

const base_Url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow }) {
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data?.results ?? []);
    }
    fetchData();
  }, [fetchUrl]);

  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  const handleClick = async (movie) => {
    // If a trailer is already open, close it.
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      // Your TMDB API key is hardcoded here.
      const TMDB_API_KEY = "2a17e92d8398e13198463b5862d44b7d";
      try {
        const response = await axios.get(
          /movie/${movie.id}/videos?api_key=${TMDB_API_KEY}&language=en-US
        );

        // Find the first official trailer or a teaser from the results.
        const trailer = response.data.results.find(
          (video) => video.type === "Trailer" || video.type === "Teaser"
        );

        // If a trailer is found and has a key, set the trailer URL state.
        if (trailer && trailer.key) {
          setTrailerUrl(trailer.key);
        } else {
          // If no trailer is found, log a message to the console.
          console.log("No trailer found for this movie.");
          setTrailerUrl("");
        }
      } catch (error) {
        // Log an error if the API request fails.
        console.error("Failed to fetch trailer:", error);
      }
    }
  };

  // Log the current trailerUrl state to see if it's being set.
  console.log("Current trailerUrl:", trailerUrl);

  return (
    <div className="row">
      <h2 className="row_title">{title}</h2>
      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            // Correctly passes the function reference to onClick.
            onClick={() => handleClick(movie)}
            className={row_poster ${isLargeRow && "row_posterLarge"}}
            src={`${base_Url}${
              isLargeRow ? movie.poster_path : movie.backdrop_path
            }`}
            alt={movie.name}
          />
        ))}
      </div>
      {/* Conditionally render the YouTube component if trailerUrl is not empty. */
// Row.js

import React, { useEffect, useState } from "react";
import axios from "./axios";
import "./Row.css";

const base_Url = "https://image.tmdb.org/t/p/original/";
const fallbackImg = "https://via.placeholder.com/200x300?text=No+Image";

function Row({ title, fetchUrl, isLargeRow }) {
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data?.results ?? []);
    }
    fetchData();
  }, [fetchUrl]);

  const handleClick = async (movie) => {
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      const TMDB_API_KEY = "2a17e92d8398e13198463b5862d44b7d";
      try {
        const response = await axios.get(
          `/movie/${movie.id}/videos?api_key=${TMDB_API_KEY}&language=en-US`
        );

        const trailer = response.data.results.find(
          (video) => video.type === "Trailer" || video.type === "Teaser"
        );

        if (trailer && trailer.key) {
          setTrailerUrl(
            `https://www.youtube.com/embed/${trailer.key}?autoplay=1`
          );
        } else {
          console.log("No trailer found for this movie.");
          setTrailerUrl("");
        }
      } catch (error) {
        console.error("Failed to fetch trailer:", error);
      }
    }
  };

  return (
    <div className="row">
      <h2 className="row_title">{title}</h2>
      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            onClick={() => handleClick(movie)}
            className={`row_poster ${isLargeRow ? "row_posterLarge" : ""}`}
            src={
              `${base_Url}${
                isLargeRow ? movie.poster_path : movie.backdrop_path
              }` || fallbackImg
            }
            alt={movie.name || "Movie"}
            onError={(e) => (e.target.src = fallbackImg)}
          />
        ))}
      </div>
      {trailerUrl && (
        <iframe
          width="100%"
          height="390"
          src={trailerUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}

export default Row;
