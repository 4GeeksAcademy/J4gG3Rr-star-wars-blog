// Import necessary hooks and components from react-router-dom and other libraries.
import { Link, useParams } from "react-router-dom";  // To use link for navigation and useParams to get URL parameters
import PropTypes from "prop-types";  // To define prop types for this component
import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";

// Define and export the Single component which displays individual item details.
export const Nave = props => {

    const [nave, setNave] = useState([])
 
  const { naveId } = useParams()

  useEffect(()=>{

    fetch('https://www.swapi.tech/api/starships/' + naveId)
    .then((reponse) => reponse.json())
    .then((data) => setNave(data.result.properties))

  },[])

  return (
    <div className="container text-center">
      {/* Display the title of the todo element dynamically retrieved from the store using theId. */}
      <div className="d-flex mb-5">

        <img src={rigoImageUrl} style={{width: "800px", height: "600px"}} className="card-img-top" alt="..."/>

        <div className="d-flex flex-column">
          <h1 className="display-5 my-5"> {nave.name}</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos aut, quas ut rerum ipsam architecto maiores eos nemo quidem facere assumenda itaque cum magnam quisquam voluptas aspernatur iste laboriosam corrupti. Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium officia eum sequi provident laborum molestias in possimus, aliquid magnam voluptas? Ratione at ullam quaerat, corrupti aliquid esse earum nemo ad? Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, tempora quidem quibusdam dolorum rerum neque modi, facilis itaque illum quod iure, corrupti unde cupiditate error veniam molestiae perferendis accusantium. Quidem! Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore aut ipsum enim corrupti, omnis est quidem atque fuga dolores aliquam voluptatum non. Vitae quo minus incidunt explicabo consequuntur dolor mollitia!
          </p>
        </div>
      </div>
      <div className="d-flex justify-content-between">
        <h5 className="text-danger"><strong className="text-decoration-underline">id:</strong> {naveId}</h5>
        <h5 className="text-danger"><strong className="text-decoration-underline">model:</strong> {nave.model}</h5>
        <h5 className="text-danger"><strong className="text-decoration-underline">manufacturer:</strong> {nave.manufacturer}</h5>
        <h5 className="text-danger"><strong className="text-decoration-underline">passengers:</strong> {nave.passengers}</h5>
        <h5 className="text-danger"><strong className="text-decoration-underline">cost_in_credits:</strong> {nave.cost_in_credits}</h5>
        <hr className="my-4" />  {/*A horizontal rule for visual separation.  */}
      </div>
    </div>
  );
};

// Use PropTypes to validate the props passed to this component, ensuring reliable behavior.
Nave.propTypes = {
  // Although 'match' prop is defined here, it is not used in the component.
  // Consider removing or using it as needed.
  match: PropTypes.object
};
