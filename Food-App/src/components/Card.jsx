import React from "react";
import {CDN_URL} from "../utils/constents"

const Card = ({data}) => {
    const {name,costForTwo,avgRating,totalRatingsString,cloudinaryImageId } = data?.info;
  return (
    <div className="shadow-blue-600 rounded-2xl shadow-2xl ">
      <div className="card  w-70 ">
        <figure className="p-4">
          <img
            src={CDN_URL + cloudinaryImageId }
            alt="Shoes"
            className="rounded object-fill shadow-lg w-full h-50"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <div>
            <ol className="flex justify-between text-lg">
              <li>⭐{avgRating}</li>
              <li>{totalRatingsString}</li>
            </ol>
          </div>
          <h2 className="text-lg flex justify-center">{costForTwo}</h2>
        </div>
      </div>
    </div>
  );
};

export default Card;
