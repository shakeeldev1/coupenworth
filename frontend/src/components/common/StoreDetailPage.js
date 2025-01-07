import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { FaTruck, FaUserShield, FaKey } from "react-icons/fa";
import "./StoreDetailPage.css";
import useGetSingleStore from "../hooks/useGetSingleStore";
import SingleTag from "./SingleTag";
import SingleCouponShopePage from "./SingleCouponShopePage";

const StoreDetailPage = () => {
  const { name } = useParams();
  const { data: store, isLoading, isError, error } = useGetSingleStore(name);
  const [selectedTag, setSelectedTag] = useState(null);
  console.log("store", store);
  if (isLoading)
    return <p className="loading-message">Loading store details...</p>;
  if (isError) return <p className="error-message">{error}</p>;

  // Extract unique tags from coupons, ensuring fallback for empty arrays
  const uniqueTags = Array.from(
    new Set(store?.couponsIds?.flatMap((coupon) => coupon.tags || []))
  );
  console.log("Coupons Data:", store?.couponsIds);

  // Filter coupons by selected tag
  const filteredCoupons = selectedTag
    ? store.couponsIds.filter((coupon) => coupon.tags?.includes(selectedTag))
    : store.couponsIds;

  return (
    <>
      <div className="flex flex-row items-center justify-center w-full p-2 bg-white">
        <div className="w-[80%] flex items-center  gap-6 p-6 bg-white justify-start ">
          <div className="flex items-center justify-center px-2 py-6 border border-gray-200 rounded-lg ">
            <img
              className="w-24 rounded-lg "
              src={store.logo || "placeholder-image.jpg"}
              alt={store.name}
            />
          </div>
          <div className="flex flex-col items-start space-y-2 ">
            <h1 className="text-2xl font-semibold text-gray-800">
              {store.name}
            </h1>
            <p className="text-sm text-gray-600 line-clamp-2">
              {store.description}
            </p>
            <p className="text-sm font-medium text-gray-700">
              Total Coupons:{" "}
              <span className="font-bold text-green-600">
                {store?.couponsIds?.length || 0}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Tags Section */}
      <div className="mt-7  flex flex-wrap bg-white  justify-center gap-4 p-4  w-[100%]">
        <div className="flex justify-start gap-3 w-[80%]">
          {uniqueTags.map((tag) => {
            const tagCouponCount = store.couponsIds.filter((coupon) =>
              coupon.tags?.includes(tag)
            ).length;

            return (
              <SingleTag
                key={tag}
                tag={tag}
                tagCouponCount={tagCouponCount}
                setSelectedTag={setSelectedTag}
                selectedTag={selectedTag}
              />
            );
          })}
        </div>
      </div>

      <div className="flex flex-col-reverse bg-white lg:flex-row md:flex-row-reverse   justify-center  w-full gap-6 p-4">
        <div className="flex flex-col justify-start items-center gap-2 w-full md:w-[70%] ">
          {filteredCoupons.map((items, index) => (
            <SingleCouponShopePage key={index} items={items} index={index} />
          ))}
        </div>
        <div className="store-detail-page bg-white">
          <aside className="sidebar">
            <h2>What discounts can we get from {store.name}?</h2>
            <ul className="discount-list">
              {store.freeShipping && (
                <li>
                  <FaTruck className="icon" /> Free Shipping
                </li>
              )}
              {store.memberDiscount && (
                <li>
                  <FaKey className="icon" /> Member Discount
                </li>
              )}
              {store.militaryDiscount && (
                <li>
                  <FaUserShield className="icon" /> Military Discount
                </li>
              )}
            </ul>

            {store.promotionalInfo ? (
              <div className="promo-info">
                <h3>{store.name} Promotional Information</h3>
                <p>{store.promotionalInfo}</p>
              </div>
            ) : (
              <p>No promotional information available.</p>
            )}

            {store.pointsToKnow?.length > 0 ? (
              <div className="additional-info">
                <h3>Points you should know about {store.name}</h3>
                <ul className="points-list">
                  {store.pointsToKnow.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p></p>
            )}
          </aside>
        </div>
      </div>
    </>
  );
};

export default StoreDetailPage;
