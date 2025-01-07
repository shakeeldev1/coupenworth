import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useGetSingleCoupon from '../hooks/useGetSingleCoupon'; // Import the hook

const CouponId = () => {
  const { couponId } = useParams(); // Assuming you have a route parameter for couponId
  const { data: coupon, isLoading, isError } = useGetSingleCoupon(couponId); // Using the hook
  const navigate = useNavigate();

  if (isLoading) return <p>Loading coupon...</p>;
  if (isError) return <p className='text-red-500'>Error loading coupon data</p>;
  console.log('coupon', coupon);

  return (
    <div className='bg-purple-50 py-10 px-5'>
      <div className='flex justify-center'>
        <div className='flex flex-wrap justify-center gap-6'>
          {coupon ? (
            <div
              key={coupon.code}
              className='flex flex-col md:flex-row mainparent justify-center items-center bg-white p-6 rounded-lg w-full md:w-[80%] lg:w-[70%] mb-6'
            >
              <div className='flex flex-col items-center justify-center w-full md:w-1/3'>
                <span className='text-white text-sm flex flex-col font-bold bg-purple-500 py-1 px-2 rounded mb-4'>
                  {coupon.discount}% OFF
                </span>
                <img
                  src='/assets/category.png'
                  alt='Coupon'
                  className='h-16 w-auto my-4'
                />
              </div>

              {/* Coupon Details Section */}
              <div className='flex flex-col justify-between w-full md:w-2/3'>
                <div>
                  <p className='text-black text-medium mb-4'>
                    {coupon.description}
                  </p>
                  <p className='text-gray-500 mb-4'>
                    Ends:{' '}
                    {coupon.expiryDate
                      ? new Date(coupon.expiryDate).toLocaleDateString()
                      : 'N/A'}
                  </p>
                </div>

                {/* Button Section */}
                <div className='flex lg:justify-end md:justify-center sm:justify-center md:mt-4 mt-2'>
                  <button
                    onClick={() => navigate(`/coupon/${coupon._id}`)} // Navigate to a specific coupon page if needed
                    className='bg-purple-800 text-white py-2 px-6 rounded hover:bg-purple-700'
                  >
                    Get Code
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className='text-gray-500 text-center'>Coupon not found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CouponId;
