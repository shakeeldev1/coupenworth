import React from 'react';
import { FiEdit, FiTrash } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SingleStoreCategory = ({ category, onDelete }) => {
  console.log('Category', category);
  const formatUrl = (url) => {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return `http://${url}`;
    }
    return url;
  };

  return (
    <div
      key={category._id}
      className='flex flex-col overflow-hidden w-[100%] md:w-[30%] sm:w-[100%] lg:mt-2 md:mt-4 sm:mt-5 transition-shadow duration-300 bg-white border border-gray-300 rounded-lg shadow hover:shadow-lg'
    >
      <div className='flex flex-col justify-between flex-grow p-4'>
        {/* Category Name */}
        <h2 className='text-xl font-semibold text-gray-800 truncate'>
          {category.name}
        </h2>

        {/* Category Description */}
        <p className='mt-1 text-sm text-gray-600 truncate'>
          {category.description}
        </p>

        {/* Category Status */}
        <div className='mt-3 mb-3'>
          <span
            className={`inline-block px-3 py-1 text-xs font-medium rounded-full shadow-sm transition-colors duration-300 ${
              {
                Active: 'bg-green-100 text-green-800',
                Inactive: 'bg-red-100 text-red-800',
              }[category.status] || 'bg-gray-100 text-gray-800'
            }`}
          >
            {category.status}
          </span>
        </div>

        {/* Total Stores */}
        <p className='mt-2 text-sm font-medium text-gray-700'>
          Total Stores: {category.storeIds.length}
        </p>

        {/* Store Details */}
        <div className='mt-4'>
          <div className='mt-2 space-y-3 overflow-y-auto max-h-48 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 scrollbar-thumb-rounded-full'>
            {category.storeIds.map((store) => (
              <div
                key={store._id}
                className='flex items-start p-2 space-x-4 rounded-lg bg-white'
              >
                {/* Store Logo */}
                {store.logo && (
                  <img
                    src={store.logo}
                    alt={store.name}
                    className='w-12 h-12 rounded-full'
                  />
                )}

                <div className='flex-1'>
                  {/* Store Name */}
                  <h4 className='text-sm font-semibold text-gray-800'>
                    {store.name}
                  </h4>

                  {/* Store URL */}
                  <a
                    href={formatUrl(store.url)}
                    target='_blank'
                    className='text-sm text-blue-600 hover:underline'
                  >
                    {store.url}
                  </a>

                  {/* Additional Details */}
                  <p className='mt-1 text-xs text-gray-600'>
                    {store.description || 'No description available.'}
                  </p>

                  {/* Total Coupons */}
                  <p className='mt-1 text-xs text-gray-600'>
                    Total Coupons: {store.couponsIds?.length || 0}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className='flex items-center justify-between mt-6'>
          <button className='flex items-center px-3 py-2 text-sm font-medium text-blue-600 rounded'>
            <Link to={`/admin/categories/edit/${category._id}`}>
              <FiEdit className='mr-2' />
            </Link>
          </button>
          <button
            onClick={() => onDelete(category._id)}
            className='flex items-center px-3 py-2 text-sm font-medium text-red-600 rounded'
          >
            <FiTrash className='mr-2' />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleStoreCategory;
