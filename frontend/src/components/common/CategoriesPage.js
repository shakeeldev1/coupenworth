import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useGetAllCategories from '../hooks/useGetAllCategories';

const CategoriesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { data: allcategory, isLoading, isError } = useGetAllCategories();
  const navigate = useNavigate();

  if (isLoading)
    return <p className='text-center text-gray-600'>Loading categories...</p>;
  if (isError || !allcategory)
    return (
      <p className='text-center text-red-500'>Error fetching categories.</p>
    );

  // Navigate to the store detail page
  const handleStoreClick = (storeId) => {
    navigate(`/store/${storeId}`);
  };

  return (
    <div className='p-6 bg-[#F5F5F5] min-h-screen'>
      <div className='bg-white w-[93%] mx-auto rounded-lg'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-6'>
          All Categories
        </h1>

        {/* Render categories */}
        <div className='flex flex-wrap gap-10 justify-center mb-8'>
          {allcategory.map((category) => (
            <Link
              to='#'
              key={category._id}
              onClick={() => setSelectedCategory(category.name)}
              className='rounded-lg font-medium text-center transition-all'
            >
              <img
                src='/assets/category.png'
                alt=''
                className='h-16 w-auto mx-auto'
              />
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
