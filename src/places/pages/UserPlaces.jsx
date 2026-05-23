//fetches and renders all the places belongs to the user
import React from 'react';
import { useParams } from 'react-router-dom';

import PlaceList from "../components/PlaceList.jsx";

const DummyPlaces = [
  {
    id: "p1",
    title: "Empire Title",
    description: "One of the most famous sky scrapers in the world",
    imageUrl: "https://media.timeout.com/images/101705309/1024/576/image.jpg",
    address: "20 W 34th St., New York, NY 10001, United States",
    location: {
      lat: 40.7484405,
      lng: -73.9856644
    },
    creator: "u1"
  },
  {
    id: "p2",
    title: "Empire Title",
    description: "One of the most famous sky scrapers in the world",
    imageUrl: "https://www.esbnyc.com/sites/default/files/2020-01/thumbnail5M2VW4ZF.jpg",
    address: "20 W 34th St., New York, NY 10001, United States",
    location: {
      lat: 40.7484405,
      lng: -73.9856644
    },
    creator: "u2"
  }
]

const UserPlaces = () => {
  const userId = useParams().userId;
  const loadedPlaces = DummyPlaces.filter(place => place.creator === userId)
  return (
    <PlaceList items={loadedPlaces} />
  )
};

export default UserPlaces;