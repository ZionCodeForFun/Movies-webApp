import React, { useState } from "react";
import Carousel from "../../components/Carousel";
import TopTrendingHolder from "../../components/TopTrending";
import TopRatingHolder from "../../components/TopRatingHolder";
import PopularHolder from "../../components/Popular";
import SeriesMovies from "../../components/SeriesMovies";
import styled from "styled-components";

export default function Movies() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <Container>
      <Carousel />
      <TopTrendingHolder onSelect={setSelectedMovie} />
      <TopRatingHolder onSelect={setSelectedMovie} />
      <PopularHolder onSelect={setSelectedMovie} />
      <SeriesMovies onSelect={setSelectedMovie} />

      {selectedMovie && (
        <nav
          className="details"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.6), #000), url(${selectedMovie.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="image_holder">
            <img src={selectedMovie.image} alt={selectedMovie.title} />
          </div>
          <div className="right_holder">
            <h1>{selectedMovie.title}</h1>
            <h4>{selectedMovie.genre}</h4>
            <h4>{selectedMovie.year}</h4>
            <h4>Rating: {selectedMovie.rating}</h4>
            <button className="Watch_btn">WATCH NOW</button>
            <button className="exit_btn" onClick={() => setSelectedMovie(null)}>
              Close
            </button>
          </div>
        </nav>
      )}
    </Container>
  );
}

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  .details {
    width: 60%;
    height: 70vh;
    position: fixed;
    top: 15%;
    left: 25%;
    border-radius: 1rem;
    overflow: hidden;
    display: flex;
    align-items: center;
    color: white;
    .image_holder {
      width: 50%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
      img {
        width: 70%;
        height: 70%;
        border-radius: 0.5rem;
      }
    }
    .right_holder {
      width: 50%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      h1 {
        margin-bottom: 3rem;
        font-size: 3rem;
        text-align: center;
      }
      h4 {
        padding: 0.3rem;
        background-color: gray;
        border-radius: 0.2rem;
        display: block;
      }

      .exit_btn {
        padding: 1rem;
        width: fit-content;
        position: absolute;
        border-radius: 2rem;
        top: 0%;
        right: 0%;
        background-color: red;
        border: none;
        cursor: pointer;
        color: white;
        transition: all 350ms ease-in-out;
        &:hover {
          background-color: darkred;
          transform: scale(1.1);
        }
      }
      .Watch_btn {
        padding: 1rem;
        width: fit-content;
        border-radius: 2rem;
        background-color: orange;
        border: none;
        cursor: pointer;
        color: white;
        transition: all 350ms ease-in-out;
        margin-top: 5rem;
        &:hover {
          background-color: darkorange;
          transform: scale(1.1);
        }
      }
    }
  }
`;
