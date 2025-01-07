import axios from "axios";
import { useQuery } from "react-query";
import { BASE_URL } from "../../baseURL";
import { toast } from 'react-toastify';

export default function useGetSingleStore(name) {
  return useQuery(
    ["SingleStore", name],
    async () => {
      if (!name) throw new Error("Store name is required");
      try {
        const res = await axios.get(`${BASE_URL}/api/${name}`);
        // console.log(res.data.store);
        return res.data.store;
      } catch (error) {
        toast.error("Failed to fetch store data");
        throw error;
      }
    },
    {
      enabled: !!name,
      retry: 3,
    }
  );
}
