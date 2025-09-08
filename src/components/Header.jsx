import React, { useEffect, useState } from 'react'
import Badge from '@mui/material/Badge';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Table } from 'react-bootstrap';
import { DLT } from '../redux/actions/action';

const Header = () => {

    const [price,setPrice] = useState(0)
    // console.log(price);
    

    const getdata = useSelector((state)=>state.cartreducer.carts)
    console.log(getdata);
    
    const dispatch = useDispatch()

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const dlt = (id) =>{
        dispatch(DLT(id))
    }

    const total = () =>{
        let price = 0
        getdata.map((ele,k)=>{
           price = ele.price * ele.qnty + price
        })
        setPrice(price)
    }
    useEffect(()=>{
        total()
    },[total])

    return (
        <>
            <nav className="navbar navbar-expand-lg bg-dark" style={{ height: "60px" }}>
                <div className="container-fluid">
                    <NavLink to="/" className="navbar-brand text-light text-decoration-none ms-3">Add to Cart</NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-auto">
                            <li className="nav-item">
                                <NavLink to="/" className="nav-link active text-light text-decoration-none" aria-current="page" >Home</NavLink>
                            </li>

                        </ul>


                        <Badge color="secondary" badgeContent={getdata.length} showZero
                            id="basic-button"
                            aria-controls={open ? 'basic-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick}
                        >



                            <a class="nav-link active" aria-current="page" href="#">
                                <i class="fa-solid fa-cart-shopping fa-lg text-light" ></i>
                            </a>
                        </Badge>


                    </div>
                </div>

                <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    slotProps={{
                        list: {
                            'aria-labelledby': 'basic-button',
                        },
                    }}
                >

                    {
                        getdata.length ? 
                        <div className='card_details' style={{width:"24rem",padding:10}}>
                            <Table>
                                <thead>
                                    <tr>
                                        <th>Photo</th>
                                        <th>Restaurant Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        getdata.map((e)=>{
                                            return(
                                                <>
                                                <tr>
                                                    <td>
                                                     <NavLink to={`/cart/${e.id}`} onClick={handleClose}>
                                                        <img src={e.imgdata} style={{width:"5rem",height:"5rem"}} alt="" />
                                                        </NavLink>   
                                                    </td>
                                                    <td>
                                                        <p>{e.rname}</p>
                                                        <p> Price : ₹ {e.price}</p>
                                                        <p> Quantity : ₹ {e.qnty}</p>
                                                        <p style={{color:"red",fontSize:20,cursor:"pointer"}} onClick={()=>dlt(e.id)}>
                                                          <i className='fas fa-trash smalltrash'></i>
                                                        </p>
                                                    </td>
                                                     
                                                     <td className='mt-5' style={{color:"red",fontSize:20,cursor:"pointer"}} onClick={()=>dlt(e.id)}>
                                                        <i className='fas fa-trash largetrash'></i>
                                                     </td>

                                                </tr>
                                                </>
                                            )
                                        })
                                    }
                                    <p className='text-center'>Total: ₹ {price}</p>
                                </tbody>
                            </Table>
                        </div>:
                        <div className='card_details d-flex justify-content-center align-items-center' style={{width:"24rem",padding:10,position:"relative"}}>
                    <i className='fas fa-close smallclose'
                     onClick={handleClose}
                     style={{position:"absolute",top:2,right:20,fontSize:23,cursor:"pointer"}}></i>
                    <p style={{fontSize:22}}>Your cart is empty</p>
                    <img src="https://cdnl.iconscout.com/lottie/premium/thumb/empty-cart-8302196-6635017.gif" alt="" className='emptycart_img' style={{width:"5rem",padding:10}} />

                  </div>
                        
                    }
                    
                  

                </Menu>

            </nav>
        </>
    )
}

export default Header
