
import React from "react";
import Layout from "./Components/Layout";
import ProductCard from "./Components/ProductCard";

function App() {

  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      name: "Nike Shoes",
      price: 2999
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      name: "Headphones",
      price: 1499
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      name: "Wrist Watch",
      price: 1999
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
      name: "Smart Watch",
      price: 2499
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
      name: "Handbag",
      price: 1799
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
      name: "Camera",
      price: 4999
    }
  ];

  return (
    <Layout>
      <h2>Our Products</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
        />
      ))}
    </Layout>
  );
}

export default App;
