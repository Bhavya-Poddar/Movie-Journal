import React from 'react'

const MovieCard = ({ movie : {title , id , poster_path , release_date , vote_average,original_language}}) => {
  return (
     <div className='movie-card className="bg-gray-900 rounded-xl overflow-hidden mt-7 shadow-lg hover:scale-105 transition-transform duration-300"'>
        
           { poster_path ? ( 
                <img src={`https://image.tmdb.org/t/p/w500${poster_path}`} alt={title} /> )
                : (<img src ="./No-Poster.png" alt={title} />)
           }
        <div className='mt-4'>
            <h3>{title}</h3>
        </div>

        <div className='content'>
            <div className="rating">
            <img src="./star.svg " alt="Star"   className="w-4 h-4"></img>
            <p>{vote_average.toFixed(1)}</p>
            </div>
            <span>•</span>
            <p className="lang">{original_language}</p>
            <span>•</span>
            <p className="year">{release_date ? release_date.slice(0,4) : 'N/A'}</p>  

        </div>
         
     </div>
    
  )
}
export default MovieCard