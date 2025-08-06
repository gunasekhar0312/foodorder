import React, { useEffect, useState } from "react";
import Card from "./Card";
import Search from "./Search";

const Body = () => {
  const [restarents, setRestarents] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=16.3095412&lng=80.4278271&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    setRestarents(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants || []
    );
  };
  return restarents.length === 0 ? (
    <h1>Loading...</h1>
  ) : (
    <>
      <Search data={restarents}/>
      <div className="flex flex-wrap gap-12  ml-25 p-4">
        {restarents.map((restarent) => (
          <Card key={restarent.info.id} data={restarent} />
        ))}
      </div>
    </>
  );
};

export default Body;
