import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ShopPage = () => {
  const [stores, setStores] = useState([]);
  const [filteredStores, setFilteredStores] = useState([]);
  const [selectedLetter, setSelectedLetter] = useState("all");
  const [visibleStores, setVisibleStores] = useState({});

  const MAX_VISIBLE = 10;
  const alphabet = Array.from(Array(26), (_, i) => String.fromCharCode(65 + i));

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_BASE_URL}/api/stores`
        );
        const data = await response.json();
        if (response.ok && data.stores) {
          setStores(data.stores);
          setFilteredStores(data.stores);
        } else {
          console.error(
            "Failed to fetch stores:",
            data.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching stores:", error);
      }
    };

    fetchStores();
  }, []);

  const handleLetterClick = (letter) => {
    setSelectedLetter(letter);
    const filtered =
      letter === "all"
        ? stores
        : stores.filter(
            (store) => store.name && store.name[0].toUpperCase() === letter
          );
    setFilteredStores(filtered);
  };

  const organizeStores = () => {
    const groupedStores = {};
    filteredStores.forEach((store) => {
      if (store.name) {
        const firstLetter = store.name[0].toUpperCase();
        if (!groupedStores[firstLetter]) groupedStores[firstLetter] = [];
        groupedStores[firstLetter].push(store);
      }
    });
    return groupedStores;
  };

  const handleStoreClick = (store) => {
    if (store._id === "674656311a9ddbfc3fdbf8b9") {
      window.location.href = "http://adidas.couponsworth.com/";
      return;
    }
    navigate(`/${store.name}`);
  };

  const toggleVisibility = (letter) => {
    setVisibleStores((prevVisible) => ({
      ...prevVisible,
      [letter]: !prevVisible[letter],
    }));
  };

  const groupedStores = organizeStores();

  return (
    <div className="p-5 md:ps-6 lg:px-10 w-[85%] mx-auto flex flex-col gap-6 ">
      <h1 className="text-2xl font-bold text-center md:text-left">
        All Stores
      </h1>

      <div className="flex flex-wrap gap-4   justify-center md:justify-start">
        {alphabet.map((letter) => (
          <button
            key={letter}
            onClick={() => handleLetterClick(letter)}
            className={`px-6 py-4 text-sm md:text-base font-semibold border rounded transition-all ${
              selectedLetter === letter
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 hover:bg-orange-500  hover:text-white"
            }`}
          >
            {letter}
          </button>
        ))}
        <button
          onClick={() => handleLetterClick("all")}
          className={`px-4  py-2 text-sm md:text-base font-semibold border rounded transition-all ${
            selectedLetter === "all"
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700  hover:bg-orange-500 hover:text-white"
          }`}
        >
          All
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {Object.keys(groupedStores)
          .sort()
          .map((letter) => (
            <div
              key={letter}
              className="flex flex-col md:flex-row  gap-2 md:gap-4 maincomponets"
            >
              {/* Parent Component */}
              <div
                className="flex items-center w-full justify-start ps-3 md:ps-0 md:justify-center h-10 md:w-28 md:h-28  rounded-lg text-xl md:text-2xl font-bold text-gray-600 parentcomp"
                style={{ flexShrink: 0 }}
              >
                {letter}
              </div>

              {/* Stores List */}
              <div className="flex flex-wrap gap-4 md:gap-x-6">
                {groupedStores[letter]
                  .slice(0, visibleStores[letter] ? undefined : MAX_VISIBLE)
                  .map((store) => (
                    <span
                      key={store._id}
                      className="hover:text-orange-600 waleedcomp  cursor-pointer py-1 px-2 rounded-md"
                      onClick={() => handleStoreClick(store)}
                    >
                      {store.name}
                    </span>
                  ))}
                {groupedStores[letter].length > MAX_VISIBLE && (
                  <button
                    onClick={() => toggleVisibility(letter)}
                    className="text-blue-500 text-sm md:text-base"
                  >
                    {visibleStores[letter] ? "See Less" : "Show More"}
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ShopPage;
