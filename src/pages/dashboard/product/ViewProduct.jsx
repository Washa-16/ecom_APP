import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductDetails } from "../../../api/dashboard";
import { addToCart } from "../../../api/cart";
import { NormalButton } from "../../../component/common/button";
import Loader from "../../../component/common/loader";

const ViewProduct = () => {
  const [product, setProduct] = useState(null);
  console.log(product, "product Details");
  const [loading, setLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const { id } = useParams();
  //const productId = id;
  console.log(id, "productId");

  useEffect(() => {
    if (id) {
      fetchProductDetails(id);
    }
  }, [id]);

  const fetchProductDetails = (id) => {
    setLoading(true);
    //const query =  id ;
    getProductDetails(id)
      .then((response) => {
        console.log(response, "ress");
        setProduct(response?.data);
      })
      .catch((error) => {
        console.log(error, "Error fetching product details");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleAddToCart = () => {
    setCartLoading(true);
    const payload = {
      userId: 1,
      products: [
        {
          id: id,
        },
      ],
    };
    addToCart(payload)
      .then((response) => {
        console.log(response, "add to cart response");
        alert("Product Added to Cart Successfully");
      })
      .catch((error) => {
        console.log(error, "Error adding to cart");
      })
      .finally(() => {
        setCartLoading(false);
      });
  };

  if (loading) {
    return <Loader overlay={true} text="Loading..." size="lg" />;
  }

  return (
    <div className="container py-5">
      <div className="row ">
        <div className="col-md-6 ">
          <img
            src={product?.image}
            alt={product?.title}
            className="img-fluid bg-light p-4 rounded"
          />
        </div>

        <div className="col-md-6 py-4">
          <p className="text-muted">{product?.category}</p>
          <p className="h3 text-primary">{product?.title}</p>
          <div className="d-flex justify-content-between">
            <p className="h4 text-dark">$ {product?.price}</p>
            <div className="d-flex">
              <p className="bg-light text-dark fw-bold">
                ⭐{product?.rating?.rate}
              </p>
              <p className="text-muted fst-italic">
                ({product?.rating?.count} reviews)
              </p>
            </div>
          </div>
          <hr className="" />
          <p className="h4 fw-bilder">Descriptipn:</p>
          <p>{product?.description}</p>

          <div className="d-flex gap-3 mt-4">
            <NormalButton
              variant="dark"
              size="lg"
              className="flex-fill"
              loading={cartLoading}
              onClick={handleAddToCart}
            >
              Add to Cart
            </NormalButton>
            <NormalButton
              variant="secondary"
              size="lg"
              className="flex-fill"
              onClick={() => console.log("Buy Now")}
            >
              Buy Now
            </NormalButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProduct;
