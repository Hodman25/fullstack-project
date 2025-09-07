import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Dash from './Dash';

function Updateproduct(props) {
    const [product, setProduct] = useState("")
    const [quantity, setQuantity] = useState()
    const [price, setPrice] = useState()
    // const [status, setStatus] = useState("")
    const [desc, setDesc] = useState("")
    const [image, setImage] = useState("")



    const navigate = useNavigate()
    const params = useParams()

    const handlreadsingle = ()=>{

        axios.get(`http://localhost:7000/read/single/product/${params.id}`).then((res)=>{
            setProduct(res.data[0].name)
            setQuantity(res.data[0].quantity)
            setPrice(res.data[0].price)
            setDesc(res.data[0].desc)
            setImage(res.data[0].img)
          
        })
    }

    useEffect(()=>{
        handlreadsingle()
    },[])


    const handleUpdate = (e)=>{
        e.preventDefault()
        axios.put(`http://localhost:7000/update/product/${params.id}`,{
            "name": product,
            "quantity": quantity,
            "price": price,
            "desc": desc,
            "img": image
        }).then(()=>{
            alert("updated")
            navigate("/product")
        })
    }


    return (
        <div className="l">
            <Dash />
        <div className='ml-[22%] flex justify-center items-center h-screen'>
            <form className='bg-[#47D6B6] w-[500px] h-[450px]  p-10 rounded-lg '>
                <input value={product} onChange={(s)=> setProduct(s.target.value) } className='w-80 h-10 rounded-lg px-5 text-xl ' type="text" placeholder='product name' /><br /> <br />
                <input value={quantity} onChange={(s)=> setQuantity(s.target.value) } className='w-80 h-10 rounded-lg px-5 text-xl ' type="number" placeholder='quantity' /><br /> <br />
                <input value={price} onChange={(s)=> setPrice(s.target.value) } className='w-80 h-10 rounded-lg px-5 text-xl ' type="text" placeholder='price' /><br /> <br />
                <input value={desc} onChange={(s)=> setDesc(s.target.value) } className='w-80 h-10 rounded-lg px-5 text-xl ' type="text" placeholder='description' /><br /> <br />
                {/* <select value={status} onChange={(s)=> setStatus(s.target.value) } className='w-80 h-10 rounded-lg px-5 text-xl '> 
                    <option>Available</option>
                    <option>out of stock</option>
                </select> <br /> <br /> */}
               <input onChange={(s)=> setImage(s.target.files[0])} className='file:w-32 file:h-10 file:rounded-lg' type="file"  /><br /> <br />

                <button onClick={handleUpdate} className='bg-[#29ADB2] px-8 py-2 text-white text-2xl ml-10 rounded-lg mt-3 '>update</button>
            </form>
        </div>
        </div>
    );
}

export default Updateproduct;