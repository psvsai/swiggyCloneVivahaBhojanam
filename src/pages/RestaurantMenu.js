import { useState, useEffect } from "react"
import Shimmer from "../components/Shimmer"
// import axios from "axios"
import { useParams } from "react-router"

const RestaurantMenu = () =>{

    const [resInfo , setResInfo] = useState(null)

    const {id} = useParams();
    // console.log(param);

    useEffect(() =>{
        console.log("fetch ran")
        fetchAPI();
    },[])

    const fetchAPI = async() =>{
        try{
            const data = await fetch(
                `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.310250255924732&lng=78.51757854223251&restaurantId=+${id}+&catalog_qa=undefined&submitAction=ENTER`);
              const response = await data.json();
              console.log(json);
              setResInfo(response.data);        

        }catch(error){
            console.log("Failed Fetch",error.message)
        }
    }

    if(resInfo === null) return <Shimmer/>;
    

    const {name , costForTwo , cuisines, avgRating, locality} =
   resInfo?.data?.cards[2].card?.card?.info || {};

    return  (
        <>
        <div className = "resmenu_cont">
            <div>
                <h1>{name}</h1>
                <p>{costForTwo}</p>
                <p>{cuisines?.join(", ")}</p>
                <p>{avgRating}</p>
                <p>{locality}</p>
            </div>
            <div>
                {/* <ul>

                //     <li>Biryani</li> */}
                {/* // </ul> */}
            </div>
        </div>
        </>
    )
}

export default RestaurantMenu