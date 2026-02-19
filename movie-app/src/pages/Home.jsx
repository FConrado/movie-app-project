import MovieCard from "../components/MovieCard"
import { useState, useEffect} from "react"
import { searchMovies, getPopularMovie } from "../services/api";
import "../styles/Home.css"

function Home(){
    const [searchQuery, setSearchQuery] = useState(""); //atualiza a cada mudança no código
    const [movies, setMovies] = useState([]) //define quando atualiza, se vazio, roda uma vez na primeira vez que o componente for renderizado
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                setMovies(await getPopularMovie())
            } catch(err) {
                console.log(err)
                setError("Failed to load movies...")
            }
            finally {
                setLoading(false)
            }
        }

        loadPopularMovies()
    }, []) //função lambda, array de dependencia (vazio)

    const handleSearch = async (e) => {
        e.preventDefault()
        if(!searchQuery.trim())return
        if(loading)return

        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }catch(err){
            console.log(err)
            setError("Failed to search for movies")
        }finally{
            setLoading(false)
        }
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