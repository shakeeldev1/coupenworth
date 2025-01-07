import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { AiOutlinePlus } from 'react-icons/ai';
import useGetAllCategories from '../hooks/useGetAllCategories';
import CustomModal from '../Model';
import CategoryList from './CategoryList';
import './CategoryManagement.css';
import SingleStoreCategory from './SingleStoreCategory';
import useDeleteCategory from '../hooks/useDeleteCategory'; // Import the delete hook

const CategoryManagement = () => {
  const {
    data: allCategories,
    isLoading,
    isError,
    error,
  } = useGetAllCategories();
  console.log('All Categories', allCategories);
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const { mutate: deleteCategory } = useDeleteCategory(); // Use the delete hook

  useEffect(() => {
    if (allCategories) {
      setCategories(allCategories);
      setFilteredCategories(allCategories);
    }
  }, [allCategories]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterCategories(query, filterStatus);
  };

  const handleFilter = (status) => {
    setFilterStatus(status);
    filterCategories(searchQuery, status);
  };

  const filterCategories = (query, status) => {
    let filtered = categories;

    if (query) {
      filtered = filtered.filter((category) =>
        category.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (status !== 'All') {
      filtered = filtered.filter((category) => category.status === status);
    }

    setFilteredCategories(filtered);
  };

  const handleDelete = (id) => {
    setCategoryToDelete(id);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (categoryToDelete) {
      deleteCategory(categoryToDelete, {
        onSuccess: () => {
          // Remove category from the state after deletion
          setCategories((prev) =>
            prev.filter((category) => category._id !== categoryToDelete)
          );
          setFilteredCategories((prev) =>
            prev.filter((category) => category._id !== categoryToDelete)
          );
          setIsModalOpen(false);
        },
      });
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div className='flex flex-col md:flex-col items-center justify-between mb-6'>
      <div className='flex  flex-col lg:flex-row md:flex-col lg:items-ceter lg:justify-center md:items-center space-y-4 md:space-y-2  md:space-x-4 w-full md:w-full'>
        <h1 className='text-2xl w-full sm:w-[30%] text-center font-bold'>
          Manage Categories
        </h1>
        {/* Search Input */}
        <div className='relative w-full lg:w-[40%]'>
          <input
            type='text'
            placeholder='Search categories...'
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className='w-full px-4 py-2 text-sm border border-gray-300 rounded shadow-sm md:ml-2  focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
          <FiSearch className='absolute text-gray-500 top-2 right-2' />
        </div>

        {/* Filter Dropdown */}
        <select
          value={filterStatus}
          onChange={(e) => handleFilter(e.target.value)}
          className='w-full lg:w-60  px-4 py-2  text-sm border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
        >
          <option value='All'>All Status</option>
          <option value='Active'>Active</option>
          <option value='Inactive'>Inactive</option>
        </select>

        {/* Add Category Button */}
        <Link to='/admin/categories/add-category' className='w-full md:w-auto'>
          <button className='w-full md:w-auto lg:w-48 flex items-center justify-center px-4 py-2 text-sm text-white bg-blue-500 rounded shadow hover:bg-blue-600'>
            <AiOutlinePlus className='mr-2' /> Add Category
          </button>
        </Link>
      </div>

      <div className=' flex justify-center mt-5  gap-8 flex-wrap w-[100%]'>
        {filteredCategories?.map((category) => (
          <SingleStoreCategory
            key={category._id}
            category={category}
            onDelete={handleDelete}
          />
        ))}
      </div>
      <CustomModal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        onConfirm={confirmDelete}
        onCancel={() => setIsModalOpen(false)}
        message='Are you sure you want to delete this category?'
      />
    </div>
  );
};

export default CategoryManagement;
