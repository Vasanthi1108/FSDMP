import {useEffect, useState} from "react";
import axios from "axios";
import PropertyCard from "../components/PropertyCard";
import { Link } from "react-router-dom";

function Home(){

  const [properties,setProperties] = useState([]);
  const [search,setSearch] = useState("");

  const getProperties = async () => {

    const res = await axios.get("http://localhost:5000/api/properties");

    setProperties(res.data);

  };

  useEffect(()=>{
    getProperties();
  },[]);

  // filter properties
  const filtered = properties.filter((property)=>
    property.location.toLowerCase().includes(search.toLowerCase())
  );

  return(

    <div>

      <h1>Real Estate Properties</h1>

      <Link to="/add-property">
        <button>Add Property</button>
      </Link>

      <br/><br/>

      <input
        type="text"
        placeholder="Search by location"
        onChange={(e)=>setSearch(e.target.value)}
      />

      <br/><br/>

      {
        filtered.map((property)=>(
          <PropertyCard key={property._id} property={property}/>
        ))
      }

    </div>

  )

}

export default Home;