import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addToast } from '../redux/slice/CollectionSlice';

function ResultCard({item}) {

  const dispatch = useDispatch();

  const addToCollection = (item)=>{
    dispatch(addToast(item));
    dispatch(addCollection(item));    
  }

  return (
    <div className='w-80 h-80 bg-white rounded-xl overflow-hidden relative'>
        <a className='h-full' href={item.url} target='_blank'> 
            {item.type==='video'? <video className='w-full h-full object-cover object-center' autoPlay loop muted src={item.src}></video> : <img className='w-full h-full object-cover object-center' src={item.src}></img>}        
        </a>
        <div id='bottom' className='w-full bottom-0 absolute px-6 py-6 text-white '>
            <h2 className='text-l font-semibold capitalize'>{item.title}</h2>
            <button 
            onClick={()=>addToCollection(item)}
            className='bg-indigo-600 active:scale-95 text-white rounded-4xl px-3 py-0.3 cursor-pointer font-bold bottom-0 right-0 absolute'
            >Save
            </button>
        </div>                
    </div>
  )
}

export default ResultCard
