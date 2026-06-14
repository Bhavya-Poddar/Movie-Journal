import React from 'react'

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className='search'>
     <div>
      <img src="./search.svg" alt="Search Icon" />
      <input 
        type="text" 
        placeholder="So What Cinema Do You Want To Search Today"
        value={searchTerm}
        onChange={(e)=> 
                 setSearchTerm(e.target.value)
        }
      />
     </div>
    </div>
  )
}

export default Search