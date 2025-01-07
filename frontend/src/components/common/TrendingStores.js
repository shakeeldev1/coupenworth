import React, { useEffect, useState } from 'react';
import { FaChevronDown, FaChevronUp, FaStar } from 'react-icons/fa';
import './TrendingStores.css';
import useGetStores from '../hooks/useGetStores';
import { useNavigate } from 'react-router-dom';

const TrendingStores = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const { data: stores, isLoading, error } = useGetStores();
  const sortedStores = stores
    ?.slice()
    .sort((a, b) => {
      const aCouponsLength = a.couponsIds?.length || 0;
      const bCouponsLength = b.couponsIds?.length || 0;
      return bCouponsLength - aCouponsLength;
    })
    .slice(0, 4);

  const handleStoreClick = (storeId) => {
    navigate(`/store-details/${storeId}`);
  };

  return (
    <div className='trending-stores-container w-full'>
      <div className='header' onClick={() => setIsOpen(!isOpen)}>
        <div className='header-content'>
          <FaStar className='icon' /> {/* Header Icon */}
          <h2>Popular Stores</h2>
        </div>
        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
      </div>
      {isOpen && (
        <div className='store-list'>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>Error: {error}</p>
          ) : (
            sortedStores?.map((store) => (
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

export default TrendingStores;
