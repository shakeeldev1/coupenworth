import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Messages from './Messages';
import CategoryManagement from './CategoryManagement';
import ManageStores from './ManageStores';
import ManageUsers from './ManageUsers';
import AddStore from './AddStore';
import DeletStore from './DeletStore';
import Addcoupons from './Addcoupons';
import EditStore from './EditStore';
import AddCategory from './AddCategory';
import EditCategory from './EditCategory';
import ManageCoupons from './ManageCoupons';
import EditCoupon from './EditCoupon';
import { IoClose } from 'react-icons/io5';
import { RiMenu2Line } from 'react-icons/ri';

const AdminDashboard = () => {
  const [toggle, setToggle] = useState(false);

  const handleclose = () => {
    setToggle(!toggle);
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      // For mobile and tablet, close the sidebar when a link is clicked
      setToggle(false);
    }
  };

  return (
    <div className='flex h-screen w-full'>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 z-50 transition-transform transform ${
          toggle ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:relative lg:w-64 flex-shrink-0 p-4 text-white bg-purple-800 shadow-lg w-full sm:w-96`}
      >
        <div className='flex justify-between items-center mb-4'>
          <h1 className='text-xl font-bold text-white'>Admin Dashboard</h1>
          <IoClose
            onClick={handleclose}
            className='block text-2xl cursor-pointer lg:hidden'
          />
        </div>
        <nav>
          <ul className='space-y-2'>
            <li>
              <Link
                to='/admin/store'
                className='flex items-center px-3 py-2 space-x-2 transition-colors rounded-lg hover:bg-purple-700'
                onClick={handleLinkClick}
              >
                <span>Manage Stores</span>
              </Link>
            </li>
            <li>
              <Link
                to='/admin/categories'
                className='flex items-center px-3 py-2 space-x-2 transition-colors rounded-lg hover:bg-purple-700'
                onClick={handleLinkClick}
              >
                <span>Manage Categories</span>
              </Link>
            </li>
            <li>
              <Link
                to='/admin/coupons'
                className='flex items-center px-3 py-2 space-x-2 transition-colors rounded-lg hover:bg-purple-700'
                onClick={handleLinkClick}
              >
                <span>Manage Coupons</span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Mobile Menu Icon */}
      {!toggle && (
        <RiMenu2Line
          onClick={handleclose}
          className='absolute left-4 top-4 text-2xl cursor-pointer lg:hidden'
        />
      )}

      <main className='flex-1 bg-white p-4 overflow-y-auto'>
        <Routes>
          <Route path='/manage-users' element={<ManageUsers />} />
          <Route path='/store' element={<ManageStores />} />
          <Route path='/categories' element={<CategoryManagement />} />
          <Route path='/categories/add-category' element={<AddCategory />} />
          <Route path='/categories/edit/:id' element={<EditCategory />} />
          <Route path='/messages' element={<Messages />} />
          <Route path='/coupons' element={<ManageCoupons />} />
          <Route path='/coupons/add-coupon' element={<Addcoupons />} />
          <Route path='/coupons/edit-coupon/:id' element={<EditCoupon />} />
          <Route path='/store/add-store' element={<AddStore />} />
          <Route path='/store/deletstore' element={<DeletStore />} />
          <Route path='/store/edit/:id' element={<EditStore />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
