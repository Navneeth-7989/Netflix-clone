import React from 'react'
import trend1 from '../assets/trend1.webp'
import trend2 from '../assets/trend2.webp'
import trend3 from '../assets/trend3.webp'
import trend4 from '../assets/trend4.webp'
import trend5 from '../assets/trend5.webp'
import trend6 from '../assets/trend6.webp'
import trend7 from '../assets/trend7.webp'
import trend8 from '../assets/trend8.webp'
import trend9 from '../assets/trend9.webp'

const Trending = () => {
    const movies = [
        {
            "id":1,
            "url":trend1
        },
        {
            "id":2,
            "url":trend2
        },
        {
            "id":3,
            "url":trend3
        },
        {
            "id":4,
            "url":trend4
        },
        {
            "id":5,
            "url":trend5
        },
        {
            "id":6,
            "url":trend6
        },
        {
            "id":7,
            "url":trend7
        },
        {
            "id":8,
            "url":trend8
        },
        {
            "id":9,
            "url":trend9
        },
    ]
    
    return (
        <div className='p-10 cursor-pointer'>
            <div className='text-2xl px-32 font-bold'>
                Trending Now
            </div>
            <div className='relative px-32'>
                <div className='images flex gap-5 overflow-scroll hide-scrollbar pt-5'>
                    {movies.map((movie, index)=>{
                        return (
                            <div key={index} className='relative'>
                                <img className='rounded-2xl min-w-[200px]' src={movie.url} alt="" />
                                <div className='text-9xl font-bold absolute bottom-0 right-[135px] text-stroke-white'>{movie.id}</div>
                            </div>
                        );
                    })}
                </div>
                

            </div>
        </div>
    )
}

export default Trending