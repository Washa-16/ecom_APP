import React, { useEffect, useState } from "react";
import { getCart } from "../../api/cart";
import { getProductList } from "../../api/dashboard";
import Loader from "../../component/common/loader";
import { NormalButton } from "../../component/common/button";
import {
  setCartProducts,
  incrementQuantity,
  decrementQuantity,
} from "../../redux/slice/cartSlice";
import { useSelector, useDispatch } from "react-redux";

const CartComp = () => {
  const [cart, setCart] = useState(null);
  const [products, setProducts] = useState([]);
  console.log(products, "productsList");
  //const [carProducts, setCartProducts] = useState([]);
  console.log(cart, "cart data");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const carProducts = useSelector((state) => state.cart.cartProducts);
  console.log(carProducts, "All redux products");

  useEffect(() => {
    fetchCart();
    //fetchProducts();
  }, []);

  //   const fetchCart = () => {
  //     setLoading(true);
  //     getCart(1)
  //       .then((response) => {
  //         console.log(response, "response data");
  //         setCart(response?.data);
  //       })
  //       .catch((error) => {
  //         console.log(error, "Error fetching cart");
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //       });
  //   };

  //   const fetchProducts = () => {
  //     setLoading(true);
  //     getProductList()
  //       .then((response) => {
  //         setProducts(response?.data);
  //       })
  //       .catch((error) => {
  //         console.log(error, "Error fetching Products");
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //       });
  //   };

  const fetchCart = () => {
    setLoading(true);
    Promise.all([getCart(1), getProductList()])
      .then(([cartResponse, productResponse]) => {
        setCart(cartResponse?.data);
        setProducts(productResponse?.data);

        const allData = cartResponse?.data?.products?.map((cartItem) => {
          const productDetails = productResponse?.data?.find(
            (product) => product?.id === cartItem?.productId,
          );
          return {
            ...cartItem,
            productDetails,
          };
        });
        dispatch(setCartProducts(allData));
      })
      .catch((error) => {
        console.log(error, "Error fetching cart data");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // const increment = (id) => {
  //   const updatedCartProducts = carProducts.map((item) => {
  //     return item?.productId === id
  //       ? {
  //           ...item,
  //           quantity: item.quantity + 1,
  //         }
  //       : item;
  //   });
  //   setCartProducts(updatedCartProducts);
  // };

  // const decrement = (id) => {
  //   const updatedCartProducts = carProducts.map((item) => {
  //     return item?.productId === id
  //       ? {
  //           ...item,
  //           quantity: Math.max(item.quantity - 1, 1),
  //         }
  //       : item;
  //   });
  //   setCartProducts(updatedCartProducts);
  // };

  const calculateTotalAmount = () => {
    return carProducts.reduce((total, item) => {
      return total + item.quantity * item.productDetails.price;
    }, 0);
  };

  const calculateTotalProducts = () => {
    return carProducts.reduce((total, item) => {
      return total + item.quantity;
    }, 0);
  };

  if (loading) {
    return <Loader overlay={true} size="lg" />;
  }

  return (
    <>
      <div className="container mt-5">
        <p className="h2 mb-4">Cart Page🛍️</p>
        <div className="row">
          <div className="col-md-8">
            {carProducts?.map((item) => {
              return (
                <div key={item.id} className="card shadow-sm mb-4">
                  <div className="card-body row align-items-center">
                    <div className="text-center col-md-3">
                      <img
                        src={item?.productDetails?.image}
                        alt={item?.productDetails?.title}
                        className="img-fluid p-4"
                        style={{ maxHeight: "250px", objectFit: "contain" }}
                      />
                    </div>
                    <div className="col-md-6">
                      <h5 className="card-title">
                        {item?.productDetails?.title}
                      </h5>
                      <p className="card-text">
                        Price: ${item?.productDetails?.price}
                      </p>
                      <div className="d-flex align-items-center mt-4">
                        <NormalButton
                          variant="dark"
                          onClick={() =>
                            dispatch(decrementQuantity(item.productId))
                          }
                        >
                          -
                        </NormalButton>
                        <span className="mx-2">{item?.quantity || 1}</span>
                        <NormalButton
                          variant="dark"
                          onClick={() =>
                            dispatch(incrementQuantity(item.productId))
                          }
                        >
                          +
                        </NormalButton>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="mb-3">Order Summary</h5>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Total Products</span>
                  <span>{calculateTotalProducts()}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="fw-semibold fs-5">
                    Subtotal ({calculateTotalProducts()} items):
                  </span>

                  <span className="fw-bold fs-4 text-dark">
                    ${calculateTotalAmount().toFixed(2)}
                  </span>
                </div>

                <NormalButton variant="success" className="w-100 fw-semibold">
                  Proceed to Buy
                </NormalButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartComp;
