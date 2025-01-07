import React from "react";

export default function SingleTag({
  tag,
  tagCouponCount,
  setSelectedTag,
  selectedTag,
}) {
  return (
    <button
      key={tag}
      onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
      className={`px-4 py-2 border  border-[#FF4500]  text-black  rounded-md ${
        selectedTag === tag ? "bg-[#F8830E] text-white" : "bg-white"
      }`}
    >
      {tag} ({tagCouponCount})
    </button>
  );
}
