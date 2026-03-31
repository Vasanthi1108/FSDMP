import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function AddProperty(){
  const [title,setTitle] = useState("");
  const [price,setPrice] = useState("");
  const [location,setLocation] = useState("");
  const [description,setDescription] = useState("");
  const [image,setImage] = useState("");
  const [sellerEmail,setSellerEmail] = useState("");
  const navigate = useNavigate();

  const handleGPSLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          if (response.data && response.data.display_name) {
            setLocation(response.data.display_name);
          } else {
            setLocation(`${latitude}, ${longitude}`);
          }
        } catch (error) {
          alert("Error fetching address from coordinates.");
        }
      }, (error) => {
        alert("Error getting GPS location. Please grant permission.");
      });
    } else {
      alert("Geolocation is not supported by your browser");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      await axios.post("http://localhost:5000/api/properties",{
        title, price, location, description, image, sellerEmail
      });
      alert("Property added successfully");
      navigate("/dashboard");
    }catch(error){
      alert("Error adding property");
    }
  }

  return(
    <div className="container" style={{display: 'flex', justifyContent: 'center'}}>
      <div className="card" style={{maxWidth: '600px'}}>
        <h2 className="text-center mb-4">Add New Property</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Property Title</label>
            <input type="text" placeholder="e.g. Luxury Apartment" onChange={(e)=>setTitle(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Price (₹)</label>
            <input type="number" placeholder="Enter price" onChange={(e)=>setPrice(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Location</label>
            <div style={{display: 'flex', gap: '0.5rem'}}>
              <input type="text" value={location} placeholder="e.g. New York, NY" onChange={(e)=>setLocation(e.target.value)} required style={{flex: 1}} />
              <button type="button" className="btn btn-secondary" onClick={handleGPSLocation} style={{width: 'auto', padding: '0 1rem'}} title="Use Current GPS Location">
                📍 GPS
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Seller Email Address</label>
            <input type="email" placeholder="owner@example.com" onChange={(e)=>setSellerEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Listing Image URL</label>
            <input type="text" placeholder="https://..." onChange={(e)=>setImage(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Describe the property..." rows="4" onChange={(e)=>setDescription(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-primary mt-2">Publish Property</button>
        </form>

        <div className="text-center mt-4">
          <Link to="/dashboard" style={{textDecoration: 'none'}}>
            <button className="btn btn-secondary">Cancel & Go Back</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AddProperty;