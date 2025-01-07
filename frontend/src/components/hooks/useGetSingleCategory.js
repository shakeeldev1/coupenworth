import axios from "axios";
import React from "react";
import { useQuery } from "react-query";
import { BASE_URL } from "../../baseURL";
import { toast } from 'react-toastify';

export default function useGetSingleCategory(categoryId) {
  // console.log("Category ID", categoryId);
  return useQuery(
    ["SingleCategory", categoryId],
    async () => {
      if (!categoryId) throw new Error("Store ID is required");
      try {
        const res = await axios.get(`${BASE_URL}/api/categories/${categoryId}`);
        // console.log(res.data.category)
        return res.data.category;
        
      } catch (error) {
        toast.error("Failed to fetch store data");
        throw error;
      }
    },
    {
      enabled: !!categoryId, // Only run the query if categoryId is not null
      retry: 2,
    }
  );
}