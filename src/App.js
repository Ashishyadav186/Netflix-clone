import React from "react";
import "./App.css";
import Row from "./Row";
import requests from "./Requests";
import Banner from "./Banner";
import Nav from "./Nav";

function App() {
  return (
    <div className="App">
      <Nav />
      <Banner />

      <Row
        title="netflix Originals"
        fetchUrl={requests.fetchNetflixOriginals}
        isLargeRow={true}
      />
      <Row title="Trending now" fetchUrl={requests.fetchTrendingnow} />
      <Row title="HorrowMovies" fetchUrl={requests.fetchHorrorMovies} />
      <Row title="TopRatedMovies" fetchUrl={requests.fetchTopRated} />
      <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
      <Row title="RomanceMovies" fetchUrl={requests.fetchRomanceMovies} />
      <Row title="ActionMovies" fetchUrl={requests.fetchActionMovies} />
      <Row title="ComedyMovies" fetchUrl={requests.fetchComedyMovies} />
    </div>
  );
}

export default App;

// https://api.themoviedb.org/3/movie/550?api_key=19f84e11932abbc79e683f82d6d1045
// 2a17e92d8398e13198463b5862d44b7d
//http://www.foxmovies.com/movies/fight-club
