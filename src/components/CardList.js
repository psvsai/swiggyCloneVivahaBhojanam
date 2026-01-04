const CardList = (props) =>{

    const {id , name , image , costForTwo , cuisines , avgRating , deliveryTime } = props;
    return(
        <>
        <div className="cardlist_con">
            <div className="cardlist_contwo">
                 <div className="rescardlist_cont">
                <img src = {image} alt="name"  width={150}/>
                <p>{id}</p>
                <p>{name}</p>
                <p>{costForTwo}</p>
                <p>{cuisines}</p>
                {/* <p className="truncate">{cuisines?.slice(0, 2).join(", ")}...</p> */}
                <p>{avgRating}</p>
                <p>{deliveryTime}</p>
                 </div>
            </div>
        </div>
        </>
    )
}

export default CardList