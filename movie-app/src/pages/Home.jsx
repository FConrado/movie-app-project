import MovieCard from "../components/MovieCard"
import { useState } from "react"
import "../styles/Home.css"

function Home(){
    const [searchQuery, setSearchQuery] = useState("");

    const movies = [
        {id: 1, title: "John Wick", release: "2024"},
        {id: 2, title: "Terminator", release: "2024"},
        {id: 3, title: "Bug's Life", release: "2024"},
        {id: 4, title: "Batman Returns", release: "2024"},
    ]

    const handleSearch = (e) => {
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("------")
    };

    return (
    <div className="Home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" 
            placeholder="Search for movies..." 
            className="search-input" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn">Search</button>
        </form>
        <div className="movies-grid">
            {movies.map(movie => (
                <MovieCard movie={movie} key={movie.id}/>
            ))}
        </div>
    </div>
    );
}

export default Home