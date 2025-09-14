import React, { useState } from 'react'

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null)
    const handleToggle =(index)=>{
        setActiveIndex((prevIndex)=>(prevIndex===index?null:index))
    }
    const question = [
        {
            "question": "What is Netflix?",
            "answer":
                "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad  all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"
        },

        {
            "question": "How much does Netflix cost?",
            "answer":
                "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts."
        },

        {
            "question": "Where can I watch?",
            "answer":
                "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere."
        },

        {
            "question": "How do i cancle?",
            "answer":
                "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
        },
        {
            "question": "What can i watch on Netflix?",
            "answer":
                "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."
        },
        {
            "question": "Is Netflix good for kids?",
            "answer":
                "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see."
        },
    ];
    return (
        <div className='px-40 h-screen'>
            <div className='pb-5 font-bold text-2xl'>Frequently Asked Questions</div>
          {question.map((items,index)=>{
           return (
              <div>
               
                <div onClick={()=>handleToggle(index)} className= ' cursor-pointer bg-neutral-800 flex items-center justify-between px-10 mt-2'>

                    <div className='w-[100%] p-5 bg-neutral-800 text-2xl'>{items.question}</div>
                    <div className='p-5 text-3xl justify-between px-10'>{activeIndex === index? "x":"+"}</div>
                </div>
                <div className={`bg-neutral-800 px-7  mt-1 overflow-hidden text-xl ${activeIndex === index? "max-h-[600px]" : "max-h-0"} duration-500`}>{items.answer}</div>
            </div>
           ) 
          })}
        </div>
    )
}

export default Faq
