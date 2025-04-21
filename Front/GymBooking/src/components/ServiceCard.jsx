import React from 'react'

export const ServiceCard = ({ name, img }) => {
  return (
    <div className='service-card' style={{ backgroundImage: `url(${img})`}}>
        <h4> {name} </h4>
    </div>
  )
}

export default ServiceCard;