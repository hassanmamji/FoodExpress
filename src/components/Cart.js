// import React from "react";

// function Cart({ cart, removeFromCart, total }) {
//   return (
//     <div id="cart" style={{ 
//       padding: "20px", 
//       background: "#f4f4f4", 
//       borderLeft: "3px solid #ff5722",
//       minHeight: "200px" 
//     }}>
//       <h2>🛒 Your Cart</h2>
//       {cart.length === 0 ? (
//         <p>No items added yet!</p>
//       ) : (
//         <ul>
//           {cart.map((item, index) => (
//             <li key={index} style={{ marginBottom: "8px" }}>
//               {item.name} - Rs {item.price}{" "}
//               <button 
//                 onClick={() => removeFromCart(index)} 
//                 style={{
//                   background: "red",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "4px",
//                   padding: "2px 8px",
//                   cursor: "pointer"
//                 }}
//               >
//                 X
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//       <h3>Total: Rs {total}</h3>
//     </div>
//   );
// }

// export default Cart;

