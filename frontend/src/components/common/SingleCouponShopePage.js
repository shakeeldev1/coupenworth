import React, { useState } from 'react';

export default function SingleCouponShopePage({ index, items }) {
  const [showModal, setShowModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState('Copy');

  const handleCopy = () => {
    navigator.clipboard.writeText(items.code);
    setCopyStatus('Copied!');
    setTimeout(() => setCopyStatus('Copy'), 1000);
  };

  return (
    <>
      {/* Coupon Card */}
      <div
        key={index}
        className='relative flex mx-auto mt-5 bg-white flex-col md:flex-row justify-center items-center p-6 rounded-lg w-full md:w-[80%] lg:w-[70%] mb-6 border-2 border-dotted border-gray-300 shadow-md'
      >
        <div className='flex flex-col items-center justify-center w-full md:w-1/3'>
          <span className='flex flex-col px-2 py-1 mb-4 text-sm font-bold text-white bg-[#2C3E50] rounded'>
            {items.discount}% OFF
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
            <p className='mb-4 text-green-700 text-medium'>{items.status}</p>
            <p className='mb-4 text-black'>{items.description}</p>
            <p className='mb-4 text-gray-500'>
              {new Date(items.expiryDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          {/* Button Section */}
          <div className='flex mt-2 lg:justify-end md:justify-center sm:justify-center md:mt-4'>
            <button
              onClick={() => setShowModal(true)}
              className='px-6 py-2 text-white bg-[#2C3E50] rounded hover:bg-[#34495E]'
            >
              Get Code
            </button>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {showModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
          <div className='relative w-[90%] max-w-md p-6 bg-white rounded-lg shadow-lg'>
            <h2 className='mb-4 text-xl font-bold text-gray-700'>
              Coupon Details
            </h2>
            <p className='mb-4 text-gray-500'>{items.description}</p>
            <p className='mb-4 text-green-700'>
              Status: <span>{items.status}</span>
            </p>
            <p className='mb-4 text-gray-500'>
              Expires on:{' '}
              {new Date(items.expiryDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <div className='flex items-center justify-between p-4 bg-white rounded'>
              <span className='text-lg font-semibold text-[#2C3E50]'>
                {items.code}
              </span>
              <button
                onClick={handleCopy}
                className='px-3 py-1 text-white bg-green-600 rounded hover:bg-green-700'
              >
                {copyStatus}
              </button>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className='absolute top-2 right-2 text-gray-500 hover:text-gray-700'
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
}
