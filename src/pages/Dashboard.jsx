import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";

function Dashboard(){
  const [properties,setProperties] = useState([]);
  const [search,setSearch] = useState("");

  const getProperties = async () => {
    const res = await axios.get("http://localhost:5000/api/properties");
    setProperties(res.data);
  };

  useEffect(()=>{
    getProperties();
  },[]);

  const filteredProperties = properties.filter((p)=>
    p.location && p.location.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div className="container">
      <div className="header">
        <h2>Property Dashboard</h2>
        <Link to="/add" style={{textDecoration: 'none'}}>
          <button className="btn btn-primary">Add Property</button>
        </Link>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search properties by location..."
          onChange={(e)=>setSearch(e.target.value)}
        />
      </div>

      {filteredProperties.length === 0 ? (
        <p className="text-muted text-center" style={{marginTop: '2rem'}}>No properties found.</p>
      ) : (
        <div className="property-grid">
          {filteredProperties.map((property)=>(
            <PropertyCard
              key={property._id}
              property={property}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard;