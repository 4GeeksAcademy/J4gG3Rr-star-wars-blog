import { Link } from "react-router-dom";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const CardPlanet = (props) => {

    const {store, dispatch} =useGlobalReducer()

    return (

        <div className="card mx-3 overflow-hidden" style={{minWidth: "35%"}}>
            <img src={rigoImageUrl} style={{width: "400px", height: "200px"}} className="card-img-top" alt="..."/>
                <div className="card-body">
                    <h5 className="card-title">{props.name}</h5>
                    <p className="card-text">{props.uid}</p>
                    <p className="card-text">{props.url}</p>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                    <Link to={'/planeta/' + props.uid} className="btn btn-primary">ver planeta</Link>
                    <button className="rounded" style={{ backgroundColor: "pink" }} onClick={()=>dispatch({
                        type: 'planeta_favorita_añadida',
                        payload: props.name,
                    })}><i className="fa-regular fa-heart"></i></button>
                    </div>
                </div>
        </div> 

    )
}


