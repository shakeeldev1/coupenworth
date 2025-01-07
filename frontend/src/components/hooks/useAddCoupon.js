import { useMutation } from "react-query";
import { BASE_URL } from "../../baseURL";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
export default function useAddCoupon() {
 const navigate = useNavigate();
  return useMutation(
    
    async (formData) => {
      console.log('Form Data being submitted of Coupon:', formData);
      try {
        const res = await axios.post(`${BASE_URL}/api/create-coupon`, formData, {
          headers: {
            "Content-Type": "application/json",
          },
        });
        toast.success("Coupon added successfully");
      navigate(`/admin/coupons`);
        console.log(res);
        // console.log(res.data);
        return res.data; // Returning the response data on success
      } catch (error) {
        console.error("Error Uploading Coupon:", error.response?.data?.message || error.message); // Improved error logging
        toast.warning(error.response?.data?.message || error.message); // Improved error logging  
        throw new Error(error.response?.data?.message || "Error uploading Coupon"); // Throw the error to handle it in React Query
      }
    }
  );
}
