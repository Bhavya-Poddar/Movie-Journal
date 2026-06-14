import React from 'react'
import Search from './components/Search.jsx'
import { useState , useEffect} from 'react'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx'
// import {useDebounce} from 'react-use'
const API_BASE_URL=  'https://api.themoviedb.org/3'
const API_KEY= import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS={
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}
const App = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [Error, setError] = useState(null);
  const [Movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearchTerm(searchTerm);
  }, 500);

  return () => clearTimeout(timer);
}, [searchTerm]);
  const fetchMovies = async (query='') => {

    try {
      setError(null);
      setIsLoading(true);
      setMovies([]);
    const endPoint = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
    const response = await fetch(endPoint, API_OPTIONS);
    const data = await response.json();
    console.log(data);
    if (!response.ok) {
      throw new Error(data.status_message || 'Failed to fetch movies');
    }
    setMovies(data.results || []);
    } catch(error){
      console.error('Error fetching movies:', error);
      setError(error.message);
      setMovies([]);
    }
   finally {
    setIsLoading(false);
  }
}

useEffect(() => {
fetchMovies(debouncedSearchTerm);
}, [debouncedSearchTerm]);
  return (
    <main>
      <div className="pattern" />
      <div className="wrapper"> <header>
        <img src="../hero-img.png" alt="Hero Banner" />
        <h1>Search Your <span className='text-gradient'>Movies</span> And Build Your Cinematic Profile</h1> 
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
    
       <section className='all-movies'>
        {isLoading ? (
          <Spinner />
        ): Error ? (
          <p className='text-red-500'>Error: {Error}
          </p>) : (<ul>
            {Movies.map(
              (movie) => (
               <MovieCard key={movie.id} movie={movie} />
              )
            )}
          </ul>)
         }

       </section>

        </div>
    </main>
  )
}
export default App 
