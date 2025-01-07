import React, { useEffect, useState } from 'react';
import { FaChevronDown, FaChevronUp, FaStore } from 'react-icons/fa'; // Added FaStore icon
import './StoreCollection.css'; // Custom CSS
import useGetStores from '../hooks/useGetStores';
import { useNavigate } from 'react-router-dom';

const StoreCollection = () => {
  const [isOpen, setIsOpen] = useState(false); // Initially closed
  const navigate = useNavigate();

  const { data: stores, isLoading, error } = useGetStores();

  const lastAddedStores = stores?.slice().reverse().slice(0, 4);
  const handleStoreClick = (storeId) => {
    navigate(`/store-details/${storeId}`);
  };

  return (
    <div className='store-collection-container w-full'>
      <div className='header' onClick={() => setIsOpen(!isOpen)}>
        <div className='header-content'>
          <FaStore className='store-icon' /> {/* Icon added here */}
          <h2>Latest Collection of Stores</h2>
        </div>
        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
      </div>
      {isOpen && (
        <div className='store-grid '>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            lastAddedStores?.map((store) => (
              <div
                key={store._id}
                className='store-card-unique'
                onClick={() => handleStoreClick(store._id)}
              >
                <img
                  src={store.logo}
                  alt={store.name}
                  className='store-logo-unique'
                />
                <h3 className='store-name-unique'>{store.name}</h3>
                <p className='coupon-count-unique'>
                  <span className='coupon-number-unique'>
                    {store.couponsIds?.length || 0}
                  </span>{' '}
                  {store.couponsIds?.length === 1 ? 'Coupon' : 'Coupons'}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default StoreCollection;
