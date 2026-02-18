import "../styles/MovieCard.css"

function MovieCard({movie}){

    function onFavoriteClick(){
        alert("clicked")
    }

    return <div className="movie-card">
        <div className="movie-poster">
            <img src={movie.url} alt={movie.title} />
            <div className="movie-overlay">
                <button className="favorite-btn" onClick={onFavoriteClick}>
                    &lt;3
                </button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release}</p>
        </div>
    </div>
}

export default MovieCard