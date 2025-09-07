import React from 'react';

function Header(props) {
    return (
        <div>
            <div className="flex justify-between px-20 py-4 items-center">
                <h1 className='text-3xl font-bold '>E-com<span className='text-[#EF7722]'>merce</span></h1>
                <ul className='flex gap-10'>
                    <li>Home</li>
                    <li>categories</li>
                    <li>Product</li>
                    <li>contact</li>
                </ul>
                <div className="">
                    <ul className='flex gap-10 items-center '>
                        <li className='border-2 px-4 py-2' ><i className='fa-solid fa-user mr-2'></i>LogIn</li>
                        <li className='border-2 px-8 py-2'>Register</li>
                        <li className='bg-[#EF7722] px-5 py-2 text-white text-xl rounded-md '><i className='fa-solid fa-shopping-cart'></i>Cart</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Header;