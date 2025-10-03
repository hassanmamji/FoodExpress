import React from "react";

function Menu({ addToCart }) {
  const items = [
    { 
      name: "Pizza", 
      price: 500, 
      img: "https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=" 
    },
    { 
      name: "Small Burger", 
      price: 300, 
      img: "https://www.allrecipes.com/thmb/5JVfA7MxfTUPfRerQMdF-nGKsLY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/25473-the-perfect-basic-burger-DDMFS-4x3-56eaba3833fd4a26a82755bcd0be0c54.jpg" 
    },
    { 
      name: "Cold Drink", 
      price: 120, 
      img: "https://thumbs.dreamstime.com/b/two-cans-world-s-most-popular-soft-drinks-coke-pepsi-poznan-pol-feb-two-cans-world-s-most-popular-soft-drinks-coca-cola-173422494.jpg" 
    },
    { 
      name: "Fries", 
      price: 150, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSBt5RdbNGN2PopQ1ox14cVQI7tiXglqrAIA&s" 
    },
    {
      name: "Spicy Pasta",
      price: 350,
      img:"https://s.lightorangebean.com/media/20240914160809/Spicy-Penne-Pasta_-done.png"
    },
    {
      name: "Chicken Roll",
      price: 200,
      img:"https://lh4.googleusercontent.com/proxy/EG-kWc7b5gqVrXOriIpVK4ao-jNHc5WfpDzv2g0PV_yIhzAl4tAXAy_9q69f00QG-3odYcWYf2jb7keCIUv5DCp2xp16tSMiXnpn"
    },
    {
      name: "Club Sandwich",
      price: 180,
      img:"https://recipes.timesofindia.com/thumb/83740315.cms?width=1200&height=900"
    },
    {
      name: "Arabic Chicken Shawarma",
      price: 260,
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnQBjEtjwFi8HHXowSnOibtSfLDmGlh8DaHw&s"
    },
    {
      name: "Vegetarion Omelette",
      price: 160,
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSywBJZGlS705zubsborR3c6Xj5yGDaEoY8ig&s"
    },
    {
      name: "Chicken Tikka Karahi",
      price: 1200,
      img:"https://ticklethosetastebuds.com/wp-content/uploads/2018/11/IMG_2415-3-2B-25281-2529.jpg"
    },
    {
      name: "White Chicken Tikka Karahi",
      price: 1450,
      img:"https://i.ytimg.com/vi/r6mWOa5wOpo/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCOxsOruvArd-qcZTkHRKpXRh36jw"
    }

  ];

  return (
    <div id="menu" style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>🍽 Our Menu</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {items.map((item, index) => (
          <div key={index} style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            width: "200px",
            textAlign: "center",
            padding: "15px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            background: "#fff"
          }}>
            <img 
              src={item.img} 
              alt={item.name} 
              style={{ 
                width: "100%", 
                height: "150px", 
                borderRadius: "8px", 
                objectFit: "cover",
                marginBottom: "10px" 
              }} 
            />
            <h3 style={{ margin: "10px 0 5px" }}>{item.name}</h3>
            <p style={{ margin: "5px 0" }}>Rs {item.price}</p>
            <button 
              onClick={() => addToCart(item)} 
              style={{
                background: "#ff5722",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;




