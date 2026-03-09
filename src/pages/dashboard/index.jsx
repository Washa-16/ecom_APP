import React, { useEffect, useState } from "react";
import DashboardCard from "../../component/card/dashboardCard";
import { getProductList } from "../../api/dashboard";
import Loader from "../../component/common/loader";

const DashboardComp = () => {
  const [products, setProducts] = useState([]);
  console.log(products, "products");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    setLoading(true);
    //const query = {};
    getProductList()
      .then((response) => {
        setProducts(response?.data);
      })
      .catch((error) => {
        console.log(error, "Error fetching Products");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Products</h3>
      {!loading ? (
        <div className="row gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2"
            >
              <DashboardCard
                id={product.id}
                image={product.image}
                tittle={product.title}
                price={product.price}
                rating={product.rating.rate}
              />
            </div>
          ))}
        </div>
      ) : (
        <Loader overlay={true} text="Loading..." size="lg" />
      )}
    </div>
  );
};

export default DashboardComp;
