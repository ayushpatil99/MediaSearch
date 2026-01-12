import React from 'react'
import { useSelector } from 'react-redux'
import SearchBar from '../components/SearchBar';
import Tabs from '../components/Tabs';
import ResultGrid from '../components/ResultGrid';

function HomePage() {
     const {query} = useSelector((store)=>store.search)
  return ( 

    <div>
       <SearchBar />

       {query!=='' ? (<><Tabs /><ResultGrid /></>)  : (<h1 className='text-center mt-35 text-2xl font-bold'>Please Search Something</h1>)}
          
    </div>
  )
}

export default HomePage
