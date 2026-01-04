
import { useRouteError } from "react-router"


const Error = () =>{

    const err = useRouteError();
    console.log(err);
    return(
        <div className="error_con">
            <h2>OOPS!!!!!</h2>
            <h4>Something went wrong</h4>
            <h3>Error :{err.status} Status:{err.statusText}</h3>
        </div>
    )
}

export default Error