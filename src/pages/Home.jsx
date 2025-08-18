import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { CardNave } from "../components/CardNave.jsx";
import { CardPlanet } from "../components/CardPlanet.jsx";
import { useEffect, useState } from "react";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()

	const [naves, setNaves] = useState([])
	const [planetas, setPlanetas] = useState([])

	useEffect(()=>{
		console.log('se cargó el componente')
		fetch('https://www.swapi.tech/api/starships')
		.then((response)=> response.json())
		.then((data)=> setNaves(data.results))
	},[])

	useEffect(()=>{
		console.log('se cargó el componente')
		fetch('https://www.swapi.tech/api/planets')
		.then((response)=> response.json())
		.then((data)=> setPlanetas(data.results))
	},[])

	return (
		<>

		<div className="mx-auto w-75">

			<h1 className="my-5 text-danger">Starships</h1>
			<div className="overflow-x-auto d-flex flex-nowrap">
				{naves.map((nave)=><CardNave key={nave.uid} uid={nave.uid} nave={nave} name={nave.name} url={nave.url}/>)}
			</div>

			<h1 className="my-5 text-danger">Planets</h1>
			<div className="overflow-x-auto d-flex flex-nowrap">
				{planetas.map((planet)=><CardPlanet key={planet.uid} uid={planet.uid} name={planet.name} url={planet.url}/>)}
			</div>

		</div>
		
		</>
	);
}; 