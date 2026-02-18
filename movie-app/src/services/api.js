const API_KEY = "f848aac52bf50b517ac3ea78adf4a34d"
const BASE_URL = "https://api.themoviedb.org/3"

export const getPopularMovie = async () => { //async quer dizer que a funcao demora pra responder, entao o codigo espera
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data = await response.json()
    return data.results
}

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    const data = await response.json()
    return data.results
}