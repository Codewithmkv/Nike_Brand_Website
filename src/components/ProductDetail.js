import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data); // data is the product object
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [productId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data: {error.message}</div>;

  return (
    <div className="product-details">
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} className="product-image" />
      <p><strong>Price:</strong> ₹{(product.price * 83).toFixed(2)}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Discount:</strong> {product.discountPercentage}%</p>
      <p><strong>Rating:</strong> {product.rating}</p>
      <p><strong>Stock:</strong> {product.stock}</p>

      {product.images && product.images.length > 0 && (
        <div className="product-images">
          {product.images.map((img, idx) => (
            <img key={idx} src={img} alt={`${product.title} ${idx}`} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
