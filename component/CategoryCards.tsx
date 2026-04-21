import "./Style.css";
import Link from "next/link";

export default function CategoryCards() {
  return (
    <div className="card-container">
      <Link href="/men" className="card">
      
        <img src="/men.png" alt="men category" />
         <div className="overlay">
        <h3>Men's Shoes</h3>
        </div>
      </Link>    

         <Link href="/women" className="card">
         
        <img src="/women.png" alt="women category" />
        <div className="overlay">
        <h3>Women's Shoes</h3>
        
      </div>   
      </Link>

           <Link href="/men" className="card">
        <img src="/sport.png" alt="sport category" />
        <div className="overlay">
        <h3>Sport's Shoes</h3>
        
      
      </div>  
      </Link> 
        
        <Link href="/sale" className="card">
         
        <img src="/casual.png" alt="casual category" />
        <div className="overlay">
        <h3>Sale Shoes</h3>
        </div>
      </Link> 
      </div>   
    
      

      
    );  
}
 