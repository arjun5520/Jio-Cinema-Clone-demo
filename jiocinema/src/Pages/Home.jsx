import { useEffect, useState } from "react";
import Carousel from "../components/carousel/Carousel";
import Channels from "../Components/channels/Channels";
import Featured from "../Components/featured/Featured";

import Header from "../Components/header/Header";
import Shows from "../Components/shows/Shows";
import Tags from "../Components/tags/Tags";

export default function Home()
{


    let [movies,setMovies] = useState([]);
    let [featuredMovies,setFeaturedMovies] = useState([])
    let [dramaMovies,setDramaMovies] = useState([])
    let [hindiMovies,setHindiMovies] = useState([])
    let [topMovies,setTopMovies] = useState([])
    let [japaneseMovies,setJapaneseMovies]=useState([])

    useEffect(async () => {

      try{

      

      
      let movieResponse = await fetch("http://localhost:3000/movies");
      let moviesData = await movieResponse.json()

      setMovies(moviesData)


        
    
                // Filter for featured movies
                let featMovies = moviesData.filter((movie) => movie.featured === true);
                setFeaturedMovies(featMovies.slice(0, 5));
    
                // Filter for drama movies
                let draMovies = moviesData.filter((movie) => movie.genre.includes("Drama"));
                setDramaMovies(draMovies.slice(0, 6));
    
                // Filter for Hindi movies
                let hinMovies = moviesData.filter((movie) => movie.language === "Hindi");
                setHindiMovies(hinMovies.slice(0, 6));
    
                // Filter for top-rated movies
                let topRatedMovies = moviesData.filter((movie) => movie.imdb >= 8.5);
                setTopMovies(topRatedMovies.slice(0, 6));
    
                // Filter for Japanese movies
                let japanMovies = moviesData.filter((movie) => movie.country === "Japan");
                setJapaneseMovies(japanMovies.slice(0, 6));



            }
            catch (err) {
                console.log(err);
            }
      
      
    }, []);

    return (
        <>
        
             <Header movies = {movies}/>
              <Tags/>
            <Carousel/>
            <Channels/>
              <Featured movies={featuredMovies}/>
              {/* <Shows/>
              <Shows/>
              <Shows/> */}

            <Shows title="Drama Movies" movies={dramaMovies}/>
            <Shows title="Hindi Language Movies" movies={hindiMovies}/>
            <Shows title="Highly Rated Movies" movies={topMovies}/> 
             <Shows title="Japaneses Movies" movies={japaneseMovies}/>
        </>
    )
}


