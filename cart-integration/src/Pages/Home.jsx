import { useEffect, useState } from "react";
import { useCart } from "../Context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
const { addToCart } = useCart();
  const apicall = async () => {
   try {
    const response = await fetch("https://dummyjson.com/products?limit=10");
    const data = await response.json();
    setProducts(data.products);
   } catch (error) {
    console.log(error);
   }
  }

  useEffect(() => {
    apicall();
  }, [])

  console.log(products);
  return (
    <>
      {products.map((product) => {
        return <div key={product.id}>
            <p>Title : {product.title}</p>
            <p>Description: {product.description}</p>
            <p>Price: {product.price}</p>
            <button onClick={() => addToCart(product)}>Add To Cart</button>
        </div>;
      })}
    </>
  );
}
