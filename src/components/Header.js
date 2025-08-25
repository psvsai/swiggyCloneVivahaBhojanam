
// import Karasuno from '../assets/Karasuno.jpg'
import { useState } from 'react';
import { LOGO_URL } from '../utils/constants'

const Header = () =>{

    const [                                                                                         ] = useState()

    return(
        <>
        <div className="header_con">
            <div className="header_insideCon">
            <div className='img_con'>
            <img src={LOGO_URL} alt='Vivahabhojanam' width={150}/>
            </div>
            <div className="list_con">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Menu</li>
                </ul>
            </div>
            <div>
            <button >Sign Up</button>
            <button> Login </button>
            </div>
            </div>
        </div>
        </>
    )
}

export default Header;