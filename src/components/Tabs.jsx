import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/slice/SearchSlice';

function Tabs() {
    const tabs = ['photos','videos','gif']

    const dispatch = useDispatch();

    const activeWindow = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex gap-10 p-10 justify-center'>        
        {tabs.map((element, idx)=>{
            return <button 
            className={`${(activeWindow==element?'bg-blue-700':'bg-gray-600')} px-5 transition cursor-pointer active:scale-95 py-2 rounded uppercase`}
            key={idx}
            onClick={()=>dispatch(setActiveTabs(element))}
            >
                {element}
            </button>
        })}
      
    </div>
  )
}

export default Tabs
