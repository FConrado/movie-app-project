import "../styles/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites(){
    const {favorites} = useMovieContext()

    if(favorites[0]){
        return (
        <div className="favorites">
            <h2>Your favorites</h2>
            <div className="movies-grid">
                {favorites.map(movie => (
                <MovieCard movie={movie} key={movie.id}/>
                ))}
            </div>
        </div>
        )
    }

    return <div className="favs-empty">
        <h2>No favorite movies yet</h2>
        <p>Start adding movies to your favorites and they will show up here</p>
    </div>
}

export default Favorites