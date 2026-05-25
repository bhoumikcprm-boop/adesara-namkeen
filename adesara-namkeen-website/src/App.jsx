export default function App() {
  const products = [
    {
      name: 'Ratlami Sev',
      price: '₹45',
      description: 'Authentic spicy Ratlami taste with crispy texture.',
    },
    {
      name: 'Tikha Sev',
      price: '₹45',
      description: 'Perfect blend of spice and crunch for tea-time snacks.',
    },
    {
      name: 'Nylon Sev',
      price: '₹40',
      description: 'Light, crispy and delicious traditional sev.',
    },
  ];

  return (
    <div style={{fontFamily:'Arial, sans-serif', background:'#fffaf3', color:'#333'}}>
      <section style={{padding:'80px 20px', background:'linear-gradient(to right,#fde68a,#fed7aa,#fecaca)'}}>
        <div style={{maxWidth:'1200px', margin:'auto'}}>
          <h1 style={{fontSize:'60px', color:'#c2410c'}}>Adesara Namkeen</h1>
          <p style={{fontSize:'20px', maxWidth:'700px'}}>
            Authentic Ratlami taste crafted with premium quality and traditional flavor.
          </p>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            style={{
              display:'inline-block',
              marginTop:'20px',
              background:'#ea580c',
              color:'white',
              padding:'14px 24px',
              borderRadius:'12px',
              textDecoration:'none',
              fontWeight:'bold'
            }}
          >
            Order on WhatsApp
          </a>
        </div>
      </section>

      <section style={{padding:'60px 20px'}}>
        <div style={{maxWidth:'1200px', margin:'auto'}}>
          <h2 style={{fontSize:'40px', color:'#c2410c'}}>Our Products</h2>

          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:'20px', marginTop:'40px'}}>
            {products.map((product, index) => (
              <div key={index} style={{background:'white', padding:'20px', borderRadius:'20px', boxShadow:'0 4px 10px rgba(0,0,0,0.1)'}}>
                <img
                  src="https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop"
                  alt={product.name}
                  style={{width:'100%', borderRadius:'12px', height:'220px', objectFit:'cover'}}
                />

                <h3 style={{fontSize:'28px', color:'#c2410c'}}>{product.name}</h3>
                <p>{product.description}</p>
                <p style={{fontWeight:'bold', marginTop:'10px'}}>{product.price}</p>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  style={{
                    display:'block',
                    marginTop:'20px',
                    background:'#ea580c',
                    color:'white',
                    textAlign:'center',
                    padding:'12px',
                    borderRadius:'12px',
                    textDecoration:'none',
                    fontWeight:'bold'
                  }}
                >
                  Order Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{background:'#1f1f1f', color:'#fff', padding:'30px', textAlign:'center'}}>
        <p>© 2026 Adesara Namkeen. All rights reserved.</p>
      </footer>
    </div>
  );
}
