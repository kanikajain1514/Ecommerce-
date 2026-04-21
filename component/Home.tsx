import "./Style.css"



export default function Home() {
  return (
    <div className="hero">
        <div className="background-overlay">
        <video autoPlay loop muted className="background-video">    
            <source src="/Shoes.mp4" type="video/mp4" />
    
        </video>
        </div>

        <div className="overlay">
        <h1>Step Into Style 👟</h1>
        <p>Discover the latest trends in shoes</p>
        <button>Shop Now</button>
      </div>
    
    </div>
    )
}