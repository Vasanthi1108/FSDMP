import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";

function EditProperty(){
  const { id } = useParams();
  const navigate = useNavigate();

  const [title,setTitle] = useState("");
  const [price,setPrice] = useState("");
  const [location,setLocation] = useState("");
  const [description,setDescription] = useState("");
  const [image,setImage] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");

  const getProperty = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/properties/${id}`);
      setTitle(res.data.title || "");
      setPrice(res.data.price || "");
      setLocation(res.data.location || "");
      setDescription(res.data.description || "");
      setImage(res.data.image || "");
      setSellerEmail(res.data.sellerEmail || "");
    } catch(err){
      console.log("Error fetching property");
    }
  };

  useEffect(()=>{
    getProperty();
    // eslint-disable-next-line
  },[id]);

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

  const updateProperty = async (e) => {
    e.preventDefault();
    try{
      await axios.put(`http://localhost:5000/api/properties/${id}`,{
        title, price, location, description, image, sellerEmail
      });
      alert("Property Updated Successfully");
      navigate("/dashboard");
    }catch(error){
      alert("Update failed");
    }
  };

  return(
    <div className="container" style={{display: 'flex', justifyContent: 'center'}}>
      <div className="card" style={{maxWidth: '600px'}}>
        <h2 className="text-center mb-4">Edit Property</h2>

        <form onSubmit={updateProperty}>
          <div className="form-group">
            <label>Property Title</label>
            <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Price (₹)</label>
            <input type="number" value={price} onChange={(e)=>setPrice(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Location</label>
            <div style={{display: 'flex', gap: '0.5rem'}}>
              <input type="text" value={location} onChange={(e)=>setLocation(e.target.value)} required style={{flex: 1}} />
              <button type="button" className="btn btn-secondary" onClick={handleGPSLocation} style={{width: 'auto', padding: '0 1rem'}} title="Use Current GPS Location">
                📍 GPS
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Listing Image URL</label>
            <input type="text" value={image} onChange={(e)=>setImage(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea value={description} rows="4" onChange={(e)=>setDescription(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-primary mt-2">Save Changes</button>
        </form>

        <div className="text-center mt-4">
          <Link to="/dashboard" style={{textDecoration: 'none'}}>
            <button className="btn btn-secondary">Cancel</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EditProperty;