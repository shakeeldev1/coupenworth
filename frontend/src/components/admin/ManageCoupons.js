import React, { useState, useEffect } from 'react';
import CouponForm from './CouponForm'; // Import the CouponForm component
import { FiEdit, FiTrash } from 'react-icons/fi'; // Icons for edit and delete
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import useGetCoupons from '../hooks/useGetCoupons';
import useDeleteCoupon from '../hooks/useDeleteCoupon';
import { AiOutlinePlus } from 'react-icons/ai';

const ManageCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [view, setView] = useState('list');
  const [searchQuery, setSearchQuery] = useState(''); // For searching
  const [filterStatus, setFilterStatus] = useState('all'); // For filtering by status
  const { data: allCoupons, isLoading, isError, error } = useGetCoupons();
  const navigate = useNavigate();
  const deleteCouponMutation = useDeleteCoupon();

  // Update the coupons list when allCoupons data is available
  useEffect(() => {
    if (allCoupons) {
      setCoupons(allCoupons);
    }
  }, [allCoupons]);

  // Filter coupons based on search query and filter status
  const filteredCoupons = coupons
    .filter(
      (coupon) =>
        coupon.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coupon.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((coupon) =>
      filterStatus === 'all'
        ? true
        : coupon.status.toLowerCase() === filterStatus
    );

  const handleDelete = async (id) => {
    deleteCouponMutation.mutate(id, {
      onSuccess: () => {
        setCoupons((prev) => prev.filter((coupon) => coupon._id !== id));
      },
    });
    console.log('Deleting coupon with ID:', id);
    // Implement your delete logic here (e.g., call API to delete the coupon)
  };

  // Format the expiry date into a readable format
  const formatDate = (date) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
  };

  return (
    <div className='p-8 mx-auto manage-coupons max-w-7xl bg-white'>
      {view === 'list' && (
        <>
          <div className='flex flex-col md:flex-col items-center justify-between mb-6'>
            {/* Search Bar */}
            <div className='flex  flex-col lg:flex-row md:flex-col lg:items-ceter lg:justify-center md:items-center space-y-4 md:space-y-2 md:space-x-4 w-full md:w-full'>
              <h1 className='text-2xl w-full sm:w-[50%] text-center font-bold'>
                Manage Coupons
              </h1>
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search Coupons'
                className='w-full px-4 py-2 text-sm border border-gray-300 rounded shadow-sm md:ml-2  focus:outline-none focus:ring-2 focus:ring-blue-400'
              />
              <select
                id='statusFilter'
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className='w-full lg:w-60  px-4 py-2  text-sm border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
              >
                <option value='all'>All Status</option>
                <option value='active'>Active</option>
                <option value='inactive'>Inactive</option>
              </select>
              <Link to={'/admin/coupons/add-coupon'}>
                <button className='w-full md:w-auto lg:w-48 flex items-center justify-center  py-2 text-sm text-white bg-blue-500 rounded shadow hover:bg-blue-600'>
                  <AiOutlinePlus className='mr-2' /> Add Category
                </button>
              </Link>
            </div>

            {/* Filter Dropdown */}
          </div>

          {isLoading ? (
            <p className='text-lg text-gray-500'>Loading coupons...</p>
          ) : isError ? (
            <p className='text-lg text-red-500'>
              Error loading coupons: {error.message}
            </p>
          ) : (
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {filteredCoupons.length > 0 ? (
                filteredCoupons.map((coupon) => (
                  <div
                    key={coupon._id}
                    className='p-6 transition duration-300 bg-white border border-gray-300 rounded-lg shadow-lg hover:shadow-xl'
                  >
                    <div className='space-y-4'>
                      <h3 className='text-xl font-semibold text-gray-800'>
                        {coupon.code}
                      </h3>
                      <p className='text-gray-600'>{coupon.description}</p>
                      <p className='font-semibold text-green-600'>
                        {coupon.discount}% off
                      </p>
                      <p className='text-gray-500'>
                        Expiry Date: {formatDate(coupon.expiryDate)}
                      </p>
                      <p className='text-gray-500'>{coupon.terms}</p>
                      <div className='mt-3 mb-3'>
                        <span
                          className={`inline-block px-3 py-1 text-xs font-medium rounded-full shadow-sm transition-colors duration-300 ${
                            {
                              Active: 'bg-green-100 text-green-800',
                              Inactive: 'bg-red-100 text-red-800',
                            }[coupon.status] || 'bg-gray-50 text-gray-800'
                          }`}
                        >
                          {coupon.status}
                        </span>
                      </div>
                    </div>
                    <div className='flex mt-6 space-x-4'>
                      <Link
                        to={`/admin/coupons/edit-coupon/${coupon._id}`}
                        className='flex items-center text-blue-600 transition duration-200 hover:text-blue-700'
                      >
                        <FiEdit className='mr-2' />
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(coupon._id)}
                        className='flex items-center text-red-600 transition duration-200 hover:text-red-700'
                      >
                        <FiTrash className='mr-2' />
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className='text-lg text-gray-500'>No coupons available</p>
              )}
            </div>
          )}
        </>
      )}

      {view === 'form' && <CouponForm onClose={() => setView('list')} />}
    </div>
  );
};

export default ManageCoupons;
