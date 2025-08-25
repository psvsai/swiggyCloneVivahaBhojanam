
import CardList from './CardList'
import { RestaurantsData } from '../utils/mockdata';
import { useState } from 'react';


//  image , costForTwo , cusinies , avgRating , deliveryTime
const Restaurant = () =>{

    const [topRes , setTopRes] = useState(RestaurantsData);
    const handleClick = () =>{
        setTopRes(RestaurantsData.filter(r => r.avgRating >= 4.5 && r.avgRating <= 5.0))
    }

    const handleOnChange = (e) =>{
        const value = e.target.value
        const filtered = RestaurantsData.filter(res => res.name.toLowerCase().includes(value.toLowerCase())
    );
    setTopRes(filtered)
    } 
    return(
        <>
        <div className='buttonandInputs'>
        <button onClick={handleClick}>Top Rated Restaurant</button>
        <input type="text"
        onChange={handleOnChange}/>
        </div>
        <div className='reslist_con'>
            <div className='reslist_conTwo'>
                <div className='reslistacard_con'>
                {topRes.map((c) =>(
                    <CardList key = {c.id} 
                    image = {c.image}
                    name = {c.name} 
                    costForTwo = {c.costForTwo} 
                    cuisines = {c.cuisines.join(", ")} // {res.cuisines.join(", ")}
                    avgRating = {c. avgRating}
                    deliveryTime = {c.deliveryTime}
                    />
                ))}
                </div>
            </div>
        </div>
        </>
    )
}

export default Restaurant;