import React from "react";
import styles from "./dashboardCard.module.scss";
import {
  dashBoardDefaultImage,
  starIcon,
} from "../../constants/imageConstants";
import { useNavigate } from "react-router-dom";

const DashboardCard = ({ tittle, image, price, rating, id }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${id}`);
  };
  return (
    <div
      className={`card p-3 shadow-lg cursor-pointer ${styles.cardWidth}`}
      onClick={handleClick}
    >
      <div className="position-relative">
        <img
          src={image || dashBoardDefaultImage}
          alt={tittle}
          className={`card-img-top ${styles.imgStyle}`}
        />
        <span className="position-absolute bottom-0 start-0 m-2 badge text-dark bg-light">
          ⭐ {rating}
        </span>
      </div>
      <div className="card-body">
        <p className="card-title text-truncate h6">{tittle}</p>
        <p className="card-text">${price}</p>
      </div>
    </div>
  );
};

export default DashboardCard;
