import axios from "axios";
import { useNavigate } from "react-router-dom";

function PropertyCard({ property }) {
  const navigate = useNavigate();

  const deleteProperty = async () => {
    try {
      if(window.confirm("Are you sure you want to delete this property?")) {
        await axios.delete(`http://localhost:5000/api/properties/${property._id}`);
        alert("Property deleted");
        window.location.reload();
      }
    } catch (error) {
      alert("Error deleting property");
    }
  };

  return (
    <div className="property-card">
      <div style={{width: '100%', height: '200px', overflow: 'hidden', borderRadius: '8px', marginBottom: '0.5rem'}}>
        <img
          src={property.image}
          alt="property"
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>
      
      <h3 style={{margin: '0', fontSize: '1.25rem'}}>{property.title}</h3>
      <p style={{margin: '0', color: 'var(--secondary)', fontWeight: '600', fontSize: '1.1rem'}}>₹{property.price}</p>
      <p style={{margin: '0', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
        <span style={{marginRight: '5px'}}>📍</span>
        <a 
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.location)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{color: 'var(--primary)', textDecoration: 'none', fontWeight: '500'}}
        >
          {property.location}
        </a>
      </p>
      
      <p style={{marginTop: '0.5rem', flexGrow: 1, fontSize: '0.95rem', lineHeight: '1.4'}}>{property.description}</p>
      
      <div className="action-buttons">
        <button className="btn btn-secondary btn-icon" onClick={() => window.location.href = `mailto:${property.sellerEmail || ''}`} style={{flex: 2}}>
          ✉️ Email Seller
        </button>
        <button className="btn btn-secondary btn-icon" onClick={() => navigate(`/edit/${property._id}`)} style={{flex: 1}}>
          Edit
        </button>
        <button className="btn btn-danger btn-icon" onClick={deleteProperty} style={{flex: 1}}>
          Del
        </button>
      </div>
    </div>
  );
}

export default PropertyCard;