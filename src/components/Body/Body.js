import React, { useState, useEffect } from "react";
import ResCard from "./ResCard";
import ShimmerCard from "./ShimmerCard";
import "./Body.css";
import restaurantData from "../../utils/restaurants.json";

const Body = ({searchText}) => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setListOfRestaurants(restaurantData);
      setFilteredRestaurants(restaurantData);
    }, 1500);
  }, []);

  useEffect(() => {
    const filtered = listOfRestaurants.filter((resList) => 
    resList.name.toLowerCase().includes(searchText.toLowerCase())
  );
    setFilteredRestaurants(filtered)
  } ,[searchText , listOfRestaurants])

  const handleTopRated = () => {
    const topRated = listOfRestaurants.filter(
      (resList) => Number(resList.rating) >= 4.2
    );
    setFilteredRestaurants(topRated);
  };

  

  return listOfRestaurants.length === 0 ? (<ShimmerCard/>) : (
    <>
      <div className="body-wrapper">
        <div className="content_container">
          <div className="filter_bar">
            <button className="filter_btn" onClick={handleTopRated}>
              Top Rated
            </button>
          </div>

          <div className="body">
            {filteredRestaurants.map((resList) => (
              <ResCard
                key={resList.id}
                name={resList.name}
                cuisine={resList.cuisine}
                rating={resList.rating}
                time={resList.time}
                image={resList.image}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Body;
