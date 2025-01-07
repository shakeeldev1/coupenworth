import React, { useState } from "react";
import useAddCoupon from "../hooks/useAddCoupon";

export default function Addcoupons() {
  const [formData, setFormData] = useState({
    code: "",
    description: "",
    expiryDate: "",
    discount: "",
    tags: "",
    terms: "",
    status: "Active",
  });
const couponMutation = useAddCoupon();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "tags" ? value.split(",").slice(0, 5).map(tag => tag.trim()) : value,
    });
  };

  // console.log('formData:', formData?.tags);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { code, description, expiryDate, discount, tags, terms } = formData;
    if (!code || !description || !expiryDate || !discount || !terms || tags.length === 0) {
      alert("Please fill in all required fields and provide at least one tag.");
      return;
    }
    couponMutation.mutate(formData);
    console.log(formData);
  };

  return (
    <div className="max-w-2xl p-6 mx-auto mt-10 bg-white rounded-lg shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-center text-purple-800">Add a New Coupon</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium text-black" htmlFor="code">
            Coupon Code
          </label>
          <input
            type="text"
            id="code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            className="w-full p-2 border border-purple-300 rounded focus:outline-none focus:ring focus:ring-purple-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-black" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border border-purple-300 rounded focus:outline-none focus:ring focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-black" htmlFor="expiryDate">
            Expiry Date
          </label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className="w-full p-2 border border-purple-300 rounded focus:outline-none focus:ring focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-black" htmlFor="discount">
            Discount (%)
          </label>
          <input
            type="number"
            id="discount"
            name="discount"
            value={formData.discount}
            onChange={handleChange}
            className="w-full p-2 border border-purple-300 rounded focus:outline-none focus:ring focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-black" htmlFor="tags">
            Tags (comma-separated, max 5)
          </label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={formData?.tags}
            onChange={handleChange}
            className="w-full p-2 border border-purple-300 rounded focus:outline-none focus:ring focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-black" htmlFor="terms">
            Terms and Conditions
          </label>
          <textarea
            id="terms"
            name="terms"
            value={formData.terms}
            onChange={handleChange}
            className="w-full p-2 border border-purple-300 rounded focus:outline-none focus:ring focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-black">Status</label>
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="status"
                value="Active"
                checked={formData.status === "Active"}
                onChange={handleChange}
                className="text-purple-500 focus:ring-purple-500"
              />
              <span className="ml-2 text-black">Active</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="status"
                value="Inactive"
                checked={formData.status === "Inactive"}
                onChange={handleChange}
                className="text-purple-500 focus:ring-purple-500"
              />
              <span className="ml-2 text-black">Inactive</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 font-semibold text-white bg-purple-800 rounded hover:bg-purple-900"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
