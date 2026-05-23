import React from 'react';

import Card from "../../shared/components/UIElements/Card.jsx";
import "./PlaceList.css";
import PlaceItem from './PlaceItem.jsx';

const PlaceList = (props) => {
  if (props.items.length === 0) {
    return <div className='place-list center'>
      <Card>
        <h1>No places found. Maybe create one?</h1>
        <button>Share Place</button>
      </Card>
    </div>
  }

  return (<ul className='place-list'>
    {props.items.map((place) =>
      <PlaceItem
        key={place.id}
        id={place.id}
        image={place.imageUrl}
        title={place.title}
        description={place.description}
        address={place.address}
        coordinates={place.location}
      />)}
  </ul>);
};

export default PlaceList;