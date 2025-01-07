import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGetCoupons from '../hooks/useGetCoupons';

const HeaderCoupons = () => {
  const { data: allcategory, isLoading, isError } = useGetCoupons();
  const [coupons, setCoupons] = useState([]);
  const [displayedCoupons, setDisplayedCoupons] = useState([]);
  const [loadedCount, setLoadedCount] = useState(50);
  const navigate = useNavigate();

  useEffect(() => {
    if (allcategory) {
      setCoupons(allcategory);
      setDisplayedCoupons(allcategory.slice(0, loadedCount));
    }
  }, [allcategory, loadedCount]);

  const loadMoreCoupons = () => {
    const newLoadedCount = loadedCount + 50;
    setLoadedCount(newLoadedCount);
    setDisplayedCoupons(coupons.slice(0, newLoadedCount));
  };

  const handleGetCouponClick = (coupon) => {
    if (coupon.storeUrl) {
      window.open(coupon.storeUrl, '_blank');
    }
    console.log('coupon', coupon);

    navigate(`/coupon/${coupon._id}`, {
      state: {
        coupon,
        store: {
          name: coupon.storeName,
          logo: coupon.storeLogo,
          url: coupon.storeUrl,
        },
      },
    });
  };

  if (isLoading) return <p>Loading coupons...</p>;
  if (isError)
    return (
      <p className='text-red-500'>An error occurred while fetching coupons.</p>
    );

  return (
    <div className='bg-purple-50 py-10 px-5'>
      <div className='text-center mb-8'>
        <h1 className='text-3xl font-bold text-purple-800'>
          Latest Verified Coupons
        </h1>
        <p className='text-purple-600 mt-2'>
          Discover the best discounts on top brands and products.
        </p>
      </div>

      <div className='flex justify-center'>
        <div className='flex flex-wrap justify-center gap-6'>
          {displayedCoupons.length > 0 ? (
            displayedCoupons.map((coupon) => (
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
                    <span className=' text-sm flex flex-col font-semibold text-green-700  py-1 px-2 rounded mb-4'>
                      {coupon.status}
                    </span>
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
                      // onClick={() => handleGetCouponClick(coupon)}
                      className='bg-purple-800 text-white py-2 px-6 rounded hover:bg-purple-700'
                    >
                      Get Code
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className='text-gray-500 text-center'>
              No coupons available at the moment.
            </p>
          )}
        </div>
      </div>

      {displayedCoupons.length < coupons.length && (
        <div className='text-center mt-8'>
          <button
            onClick={loadMoreCoupons}
            className='bg-purple-800 text-white py-2 px-6 rounded hover:bg-purple-700'
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default HeaderCoupons;
