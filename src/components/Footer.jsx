import React from 'react'

const Footer = () => {
    return (
        <div className='h-screen'>
            <div className='px-[440px]'>Ready to watch? Enter your email to create or restart your membership.</div>
            <div className="email pr-20 py-4 flex gap-2 px-[380px]">
                <input className='border border-gray-900 w-[420px] p-2 bg-black' type="email" placeholder='Email address' />
                <button className='bg-red-600 text-white w-44 font-bold p-3'>Get Started</button>

            </div>
            <div className='px-40 mt-7'>Questions? Call 000-800-919-1743</div>
            <div className='mt-7 text-neutral-700'>
                <div className='flex  px-40 justify-between'>
                    <div>FAQ</div>
                    <div>Help Center</div>
                    <div>Account</div>
                    <div>Media Center</div>
                </div>
            </div>
            <div className='mt-7 text-neutral-700'>
                <div className='flex px-40 justify-between'>
                    <div>Investors Relations</div>
                    <div className='pr-36'>Jobs</div>
                    <div className='pr-20'>Ways to watch</div>
                    <div>Terms of use</div>
                </div>
            </div>
            <div className='mt-7 text-neutral-700'>
                <div className='flex px-40 justify-between'>
                    <div>Privacy</div>
                    <div>Cookie Preferences</div>
                    <div>Corporate information</div>
                    <div>contact us</div>
                </div>
            </div>

            <div className="english px-36 mt-12">
                <select className='pr-8 border p-1 mr-2 border-gray-900 bg-gray-950 text-white' name="" id="">
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                </select>
            </div>
<div className='px-36 mt-5 text-neutral-700'>Netflix India</div>
<div className='px-36 mt-5 text-neutral-700'>This page is protected by Google reCAPTCHA to ensure you're not a bot. Learn more.</div>
        </div>
    )
}

export default Footer
