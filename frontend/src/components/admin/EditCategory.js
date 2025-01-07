import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useGetStores from '../hooks/useGetStores';
import useAddCategory from '../hooks/useAddCategory'; // Import the mutation hook
import useGetSingleCategory from '../hooks/useGetSingleCategory';
import useUpdateCategory from '../hooks/useUpdateCategory';

const EditCategory = ({ onClose }) => {
  const { id } = useParams();
  const [categoryId, setCategoryId] = useState(null);
  const [isFormChanged, setIsFormChanged] = useState(false);
  useEffect(() => {
    if (id) {
      setCategoryId(id);
    }
  }, [id]);

  const {
    data: category,
    isCategoryLoading,
    isCategoryError,
    categoryError,
  } = useGetSingleCategory(categoryId);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'Active', // Default status
    storeIds: [], // Stores associated with the category
  });

  useEffect(() => {
    if (category) {
      setFormData({
        id: category?._id,
        name: category?.name || '',
        description: category?.description || '',
        status: category?.status || 'Active',
        storeIds: category?.storeIds || [],
      });
    }
  }, [category]);

  const { data: allStores, isLoading, isError, error } = useGetStores();
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { mutate } = useUpdateCategory();

  const filteredStores = allStores?.filter((store) =>
    store.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'storeIds') {
      const selectedStores = Array.from(
        e.target.selectedOptions,
        (option) => option.value
      );
      setFormData((prev) => ({ ...prev, [name]: selectedStores }));
    } else if (name === 'status') {
      setFormData((prev) => ({ ...prev, status: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setIsFormChanged(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Call the mutate function from useAddCategory mutation hook
      await mutate(formData);

      // Close the modal or perform other actions after successful submission
      onClose();
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  if (isCategoryLoading) {
    return <div>Loading...</div>; // Show loading state while fetching category data
  }

  if (isCategoryError) {
    return <div>Error: {categoryError?.message}</div>; // Show error if fetching fails
  }

  return (
    <div className='max-w-3xl p-6 mx-auto bg-white rounded-lg shadow-lg'>
      <h2 className='mb-6 text-2xl font-semibold text-gray-800'>
        Edit Category
      </h2>
      <form onSubmit={handleSubmit} className='space-y-6'>
        {/* Category Name */}
        <div>
          <label
            htmlFor='name'
            className='block text-sm font-medium text-gray-700'
          >
            Edit Category Name
          </label>
          <input
            type='text'
            id='name'
            name='name'
            value={formData.name}
            onChange={handleChange}
            placeholder='Enter category name'
            required
            className='w-full p-3 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor='description'
            className='block text-sm font-medium text-gray-700'
          >
            Edit Description
          </label>
          <textarea
            id='description'
            name='description'
            value={formData.description}
            onChange={handleChange}
            placeholder='Enter category description'
            rows='4'
            className='w-full p-3 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
          />
        </div>

        {/* Status (Radio buttons) */}
        <div>
          <span className='block text-sm font-medium text-gray-700'>
            Edit Status
          </span>
          <div className='flex items-center mt-2 space-x-6'>
            <label className='flex items-center space-x-2'>
              <input
                type='radio'
                id='active'
                name='status'
                value='Active'
                checked={formData.status === 'Active'}
                onChange={handleChange}
                className='w-4 h-4 text-indigo-600 focus:ring-indigo-500'
              />
              <span className='text-sm font-medium text-gray-700'>Active</span>
            </label>
            <label className='flex items-center space-x-2'>
              <input
                type='radio'
                id='inactive'
                name='status'
                value='Inactive'
                checked={formData.status === 'Inactive'}
                onChange={handleChange}
                className='w-4 h-4 text-indigo-600 focus:ring-indigo-500'
              />
              <span className='text-sm font-medium text-gray-700'>
                Inactive
              </span>
            </label>
          </div>
        </div>

        {/* Store Selection Button */}
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Edit Selected Stores
          </label>
          <button
            type='button'
            onClick={() => setShowStoreModal(true)}
            className='w-full p-3 mt-1 text-left border border-gray-300 rounded-lg bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500'
          >
            {formData.storeIds.length
              ? `Selected: ${formData.storeIds.length} store(s)`
              : 'Choose stores'}
          </button>
        </div>

        {/* Buttons */}
        {isFormChanged && (
          <div className='flex justify-end space-x-4'>
            <button
              type='submit'
              className='px-6 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50'
            >
              Save
            </button>
          </div>
        )}
      </form>

      {/* Modal for selecting stores */}
      {showStoreModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50'>
          <div className='relative w-full max-w-lg p-6 transition-all duration-300 transform scale-95 bg-white rounded-lg shadow-xl hover:scale-100'>
            <button
              onClick={() => setShowStoreModal(false)}
              className='absolute text-gray-600 top-4 right-4 hover:text-gray-800 focus:outline-none'
            >
              &times;
            </button>
            <h3 className='mb-4 text-2xl font-semibold text-gray-800'>
              Select Stores
            </h3>
            <input
              type='text'
              placeholder='Search stores...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full p-3 mb-4 text-sm border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none'
            />
            <div className='flex flex-col p-3 space-y-3 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-inner max-h-64'>
              {isLoading ? (
                <p className='text-center text-gray-500'>Loading stores...</p>
              ) : filteredStores.length > 0 ? (
                filteredStores.map((store) => (
                  <label
                    key={store._id}
                    className='flex items-center p-3 space-x-4 transition-all duration-200 ease-in-out rounded-lg cursor-pointer hover:bg-gray-100'
                  >
                    <input
                      type='checkbox'
                      checked={formData.storeIds.includes(store._id)}
                      onChange={() => {
                        setIsFormChanged(true);
                        setFormData((prev) => ({
                          ...prev,
                          storeIds: prev.storeIds.includes(store._id)
                            ? prev.storeIds.filter((id) => id !== store._id)
                            : [...prev.storeIds, store._id],
                        }));
                      }}
                      className='w-5 h-5 text-indigo-600 border-gray-300 rounded-sm focus:ring-2 focus:ring-indigo-400'
                    />
                    <span className='text-sm font-medium text-gray-700'>
                      {store.name}
                    </span>
                  </label>
                ))
              ) : (
                <p className='text-center text-gray-500'>
                  No stores available.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditCategory;
