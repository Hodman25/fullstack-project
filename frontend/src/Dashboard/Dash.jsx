import React from 'react';
import { NavLink } from 'react-router-dom';

function Dash(props) {
    return (
        <div className='bg-[#23A393] h-screen w-[250px] fixed text-white '>
            <i className='fa-solid fa-chevron-right absolute right-0 text-2xl pt-2'></i>
            <i className='fa-solid fa-chevron-left  text-2xl pt-2 hidden'></i>

            <div className="mt-20  ml-10   ">
                <ul className='text-2xl font-semibold '>
                 <li className='mt-6'>  <i className='fa-solid fa-home mr-3 text-3xl'></i>Dashboard</li>
              <NavLink to='/product'><li className='mt-6'>  <i className='fa-brands fa-product-hunt mr-3 text-3xl'></i>Product</li></NavLink>
              <NavLink to='/addproduct'><li className='mt-6'>  <i className='fa-solid fa-plus mr-3 text-3xl '></i>Add Product</li></NavLink>
                </ul>
            </div>

        </div>
    );
}

export default Dash;