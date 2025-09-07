import React, { useEffect, useState } from 'react';
import axios from "axios"
import { Link } from 'react-router-dom';
import Dash from './Dash';
function Product(props) {

    const [data, setData] = useState([])

    const handleReadData = ()=>{
        axios.get("http://localhost:7000/read/product").then((res)=>{
         setData(res.data)
        })
    }

    useEffect(()=>{
        handleReadData()
    })

    const handleDeleteData = (id) =>{
        axios.delete(`http://localhost:7000/delete/product/${id}`).then(()=>{
            alert("deleted")
        })
    }

    return (
            <div className="">
                <Dash />
        <div className='ml-[18%]'>
                <table className='t-20' >
                    <thead>
                        <tr className='bg-[#23A393] text-white mt-32  '>
                            <td className='px-12 py-4 '>#</td>
                            <td className='px-12 py-4 '>images</td>
                            <td className='px-12 py-4 '>product Name</td>
                            <td className='px-12 py-4 '>Quantity</td>
                            <td className='px-12 py-4 '>price</td>
                            <td className='px-12 py-4 '>Desc</td>
                            <td className='px-12 py-4 '>Status</td>
                            <td className='px-12 py-4 '>Actions</td>
                        </tr>
                    </thead>
            {
                data.map((item) =>{
                    return <tbody>
                        <tr>
                            <td className='px-10 py-3'>{item.prId}</td>
                            {/* <td className='px-12 py-3'>{item.name}</td> */}
                            <td className='px-12 py-3'>
                                <img className='w-32  h-14 ' src={`http://localhost:7000/images/${item.prImage}`} alt={item.prImage} />
                            </td>
                            <td className='px-10 py-3'>{item.name}</td>
                            <td className='px-12 py-3'>{item.quantity}</td>
                            <td className='px-12 py-3'>{item.price}</td>
                            <td className='px-12 py-3'>{item.desc}</td>
                            <td className='px-12 py-3'>{item.status}</td>
                            <td className='px-12 py-3 flex pt-10 gap-3'>
                            <Link to={`/update/product/${item._id}`}>   <i className='fa-solid fa-edit text-green-500 text-xl '></i></Link> 
                                <i onClick={()=> handleDeleteData(item._id)} className='fa-solid fa-trash  text-red-600 text-xl '></i>
                            </td>
                            
                        </tr>
                    </tbody>
                })
            }
                    

                </table>
            </div>
        </div>
    );
}

export default Product;