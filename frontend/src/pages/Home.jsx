import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import axios from 'axios';

function Home(props) {
    const [read, setRead] = useState([])

    const handleReadData = ()=>{
        axios.get("http://localhost:7000/read/product").then((res)=>{
            setRead(res.data)
        })
    }

    useEffect(()=>{
        handleReadData()
    })

    return (
        <div className='mb-20'>
            <Header />
            <div className="flex justify-between px-20 mt-10">
                <div className="w-[550px] mt-10">
                    <h1 className='text-4xl font-bold mb-3'>Discover <span className='text-[#EF7722]'>your</span>  next favorite product </h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur. Error sunt ratione nisi dolore? Sint!</p>
                    <div className="mt-4 flex gap-10 ">
                        <button className='bg-[#EF7722] px-6 py-2 rounded-xl text-white text-xl '>Shop Now</button>
                        <button className='bg-[#d89d11] px-6 py-2 rounded-[4px] text-white text-xl '> categories</button>
                    </div>
                </div>

                <img className='w-[450px] h-96' src="https://i.pinimg.com/736x/14/f8/8b/14f88b800c3c272390b79c22172426f1.jpg" alt="" />
            </div>
            <hr />
            {/*  */}
            <div className="ml-10 mt-20 grid grid-cols-3 gap-10">

                {
                    read.map((item)=>{
                        return <div className="border-2 w-80  h-[400px] shadow-lg shadow-gray-600  ">
                    <img className='w-full h-72' src={`http://localhost:7000/images/${item.prImage}`} alt={item.prImage} />
                    <div className="flex justify-between px-4 mt-3">
                        <h1 className='font-semibold text-2xl'>{item.name}</h1>
                        <h1 className='font-semibold text-2xl'>{item.status}</h1>
                    </div>
                    <div className="flex justify-between items-center px-4 mt-3">
                        <h1 className=' text-green-600 font-semibold text-2xl  '>{item.price}</h1>
                        <h1 className='bg-[#26667F] px-4 py-2 text-white rounded-lg'><i className='fa-solid fa-shopping-cart'></i>Add</h1>
                    </div>
                </div>
                    })
                }
                
            </div>

        </div>
    );
}

export default Home;