import React, { useState } from 'react';
import './TrendingCoupons.css';
import useGetCoupons from '../hooks/useGetCoupons';

const TrendingCoupons = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const { data: Coupons, isLoading, error } = useGetCoupons();
  const topCoupons = Coupons?.reverse().slice(0, 4);

  const handleModalOpen = (coupon) => {
    setSelectedCoupon(coupon);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedCoupon(null);
  };

  return (
    <div className='trending-coupons'>
      <h2>Shop Today's Trending Coupons at Coupons Worth</h2>
      <div className='trending-slider flex-wrap lg:flex-nowrap'>
        {topCoupons?.map((store, index) => (
          <div
            key={index}
            className='relative flex mx-auto mt-5 bg-white flex-col md:flex-row justify-center items-center p-6 rounded-lg w-full md:w-[80%] lg:w-[70%] mb-6 border-2 border-dotted border-gray-300 shadow-md'
          >
            <div className='flex flex-col items-center justify-center w-full md:w-1/3'>
              <span className='flex flex-col px-2 py-1 mb-4 text-sm font-bold text-white bg-[#2C3E50] rounded'>
                {store.discount}% OFF
              </span>

              <img
                src='/assets/category.png'
                alt='Coupon'
                className='w-auto h-16 my-4'
              />
            </div>

            {/* Coupon Details Section */}
            <div className='flex flex-col justify-between w-full md:w-2/3'>
              <div>
                <p className='mb-4 text-green-700 text-medium'>
                  {store.status}
                </p>
                <p className='mb-4 text-black'>{store.description}</p>
                <p className='mb-4 text-gray-500'>
                  {new Date(store.expiryDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              {/* Button Section */}
              <div className='flex mt-2 lg:justify-end md:justify-center sm:justify-center md:mt-4'>
                <button
                  onClick={() => handleModalOpen(store)} // Pass the selected store to the modal
                  className='px-6 py-2 text-white bg-[#2C3E50] rounded hover:bg-[#34495E]'
                >
                  Get Code
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Coupon Details */}
      {showModal && selectedCoupon && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
          <div className='relative w-[90%] max-w-md p-6 bg-white rounded-lg shadow-lg'>
            <h2 className='mb-4 text-xl font-bold text-gray-700'>
              Coupon Details
            </h2>
            <p className='mb-4 text-gray-500'>{selectedCoupon.description}</p>
            <p className='mb-4 text-green-700'>
              Status: <span>{selectedCoupon.status}</span>
            </p>
            <p className='mb-4 text-gray-500'>
              Expires on:{' '}
              {new Date(selectedCoupon.expiryDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <div className='flex items-center justify-between p-4 bg-gray-100 rounded'>
              <span className='text-lg font-semibold text-[#2C3E50]'>
                {selectedCoupon.code}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(selectedCoupon.code);
                  alert('Coupon code copied!');
                }}
                className='px-3 py-1 text-white bg-green-600 rounded hover:bg-green-700'
              >
                Copy Code
              </button>
            </div>
            <button
              onClick={handleModalClose}
              className='absolute top-2 right-2 text-gray-500 hover:text-gray-700'
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendingCoupons;
