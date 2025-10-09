import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './ProductListing.css';

function ProductListing() {
  const [data, setData] = useState([]); 
  const [filteredData, setFilteredData] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(""); 
  const [cart, setCart] = useState([]); 
  const [categories, setCategories] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCart(savedCart);
  }, []);

  // Fetch products from DummyJSON
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setData(data.products);
        setFilteredData(data.products);
        setLoading(false);

        // Extract unique categories
        const uniqueCategories = [...new Set(data.products.map(p => p.category))];
        setCategories(uniqueCategories);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  // Filter products by category
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    if (!category) {
      setFilteredData(data); // show all
    } else {
      const filteredProducts = data.filter(item => item.category === category);
      setFilteredData(filteredProducts); 
    }
  };

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart, product];
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
      return updatedCart;
    });
    alert(`${product.title} added to cart!`);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data: {error.message}</div>;

  return (
    <div className="product-list">
      <div className="categories">
        <ul>
          {categories.map((cat, idx) => (
            <li key={idx} onClick={() => handleCategoryClick(cat)}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </li>
          ))}
          <li onClick={() => handleCategoryClick("")}>All</li>
          <Link to="/cart">
            <button className="cart-list">Cart ({cart.length})</button>
          </Link>
        </ul>
      </div>

      <h1>
        {selectedCategory
          ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`
          : "Product List"}
      </h1>

      <div className="card-container">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.thumbnail} alt={item.title} className="card-image" />
              <h3>{item.title.length > 20 ? `${item.title.slice(0, 20)}...` : item.title}</h3>
              <p><strong>Price:</strong> ₹{(item.price * 83).toFixed(2)}</p>
              <Link to={`/product/${item.id}`} className="details-button">Details</Link>
              <button onClick={() => handleAddToCart(item)} className="add-to-cart-button">
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>
    </div>
  );
}

export default ProductListing;
