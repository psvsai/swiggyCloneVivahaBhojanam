
import CardList from './CardList'
// import { RestaurantsData } from '../utils/mockdata';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Shimmer from './Shimmer';
//  image , costForTwo , cusinies , avgRating , deliveryTime
const Restaurant = () =>{

    const [list , setList] = useState([])
    const [originalList, setOriginalList] = useState([]);


    const fetchData = async() =>{
        console.log("before rendering")
        try{
            const response = await axios.get("http://localhost:5000/api/restaurants")
            console.log(response.data)
                  const cards = response.data?.data?.cards || [];
                  const restaurantsCard = cards.find(
                   (c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants);    
             const restaurants =
        restaurantsCard?.card?.card?.gridElements?.infoWithStyle?.restaurants ||
        [];       
           

            const IMAGE_CDN ="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

                const formatted = restaurants.map((res) => ({
                id: res.info.id,
                name: res.info.name,
                image: IMAGE_CDN + res.info.cloudinaryImageId, // may need to prepend Swiggy image CDN url
                cuisines: res.info.cuisines,
                costForTwo: res.info.costForTwo,
                avgRating: res.info.avgRating,
                deliveryTime: res.info.sla?.deliveryTime,
              }));
              setList(formatted);
              setOriginalList(formatted)
        }catch(error){
            console.log(error)
            setList([]);
        }
    }

    
    useEffect(() =>{
        fetchData()
    },[])

    // if(list.length === 0){
    //     return <Shimmer/>;
    // }
    const handleClick = () =>{
        setList(originalList.filter(r => r.avgRating >= 4.5 && r.avgRating <= 5.0))
    }

    const handleOnChange = (e) =>{
        const value = e.target.value
        const filtered = originalList.filter(res => res.name.toLowerCase().includes(value.toLowerCase())
    );
    setList(filtered)
    } 
    return list.length === 0 ? <Shimmer/> : (
        <>
        <div className='buttonandInputs'>
        <button onClick={handleClick}>Top Rated Restaurant</button>
        <input type="text"
        onChange={handleOnChange}/>
        </div>
        <div className='reslist_con'>
            <div className='reslist_conTwo'>
                <div className='reslistacard_con'>
                {Array.isArray(list) && list.map((c) =>(
                    <CardList 
                    key = {c.id} 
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