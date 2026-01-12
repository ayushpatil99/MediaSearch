import {React, useEffect} from 'react'
import {fetchVideos, fetchGIF, fetchPhotos} from '../api/mediaApi';
import {setError, setLoading, setResults} from '../redux/slice/SearchSlice'
import { useSelector, useDispatch } from 'react-redux';
import ResultCard from './ResultCard';

function ResultGrid() {

  const {query, activeTab, results, loading, error } = useSelector((store)=>store.search)

  const dispatch = useDispatch();

  useEffect(() => {
    if(!query) return ;    
     const getData = async() => {

       try {  
         dispatch(setLoading());
         let data = [];
         
         if (activeTab === 'photos') {
           let response = await fetchPhotos(query);
           data = response.results.map((item) => ({
             id: item.id,
             type: 'photo',
             title: item.alt_description,
             thumbnail: item.urls.thumb,
             src: item.urls.full,
             url : item.links.html

           }))
         }
         if (activeTab === 'videos') {
           let response = await fetchVideos(query);
           data = response.videos.map((item) => ({
             id: item.id,
             type: 'video',
             title: item.user.name || 'video',
             thumbnail: item.image,
             src: item.video_files[0].link,
             url: item.url
           }))
         }

         if (activeTab === 'gif') {
           let response = await fetchGIF(query);
           data = response.results.map((item) => ({
             id: item.id,
             type: 'gif',
             title: 'GIF',
             thumbnail: item.media_formats.gifpreview.url,
             src: item.media_formats.gif.url,
             url : item.url
           }))

         }
         dispatch(setResults(data));
       }
      

       catch (error) {
         dispatch(setError(error.message))
       }

     }

     getData();
  
  }, [query, activeTab])

  if(error) return <h1 className='text-center mt-35 text-2xl font-bold'>Some Error Occured</h1>
  if(loading) return <h1 className='text-center mt-35 text-2xl font-bold'>Loading...</h1>
  

  return (
    <div className='flex flex-wrap justify-center gap-7 overflow-hidden'>
      {results.map((item, idx)=>{
        return <div key={idx}>
          <ResultCard item={item} />          
        </div>
      })}      
    </div>
  )
}

export default ResultGrid
