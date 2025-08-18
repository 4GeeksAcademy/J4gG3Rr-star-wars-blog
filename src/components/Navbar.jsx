import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {

	const {store, dispatch} =useGlobalReducer()

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<img src="https://1000marcas.net/wp-content/uploads/2019/12/Star-Wars-logo-tm-1280x720.jpg" style={{ height: "40px" }}/>
				</Link>
				<div className="ml-auto">
					<li className="nav-item dropdown list-unstyled">
						<a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
							Favoritos {store.navesFavoritas.length + store.planetasFavoritos.length}
						</a>
						<ul className="dropdown-menu dropdown-menu-end">
						{[...store.navesFavoritas, ...store.planetasFavoritos].length === 0 ? (
						<li className="dropdown-item text-muted">No hay favoritos</li>) : ([...store.navesFavoritas, ...store.planetasFavoritos].map((favorito, index) => (
							<li key={index} className="dropdown-item d-flex justify-content-between align-items-center text-wrap">
							<span>{favorito}</span>
							<span className="ms-2" onClick={() => {
								if (store.navesFavoritas.includes(favorito)) {
									dispatch({ type: "nave_favorita_añadida", payload: favorito });
								} else {
									dispatch({ type: "planeta_favorita_añadida", payload: favorito });
									}
							}}>X</span>
							</li>
						))
						)}
						</ul>
					</li>
				</div>
			</div>
		</nav>
	);
};