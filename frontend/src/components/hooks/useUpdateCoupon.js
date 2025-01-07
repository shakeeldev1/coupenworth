import { useMutation } from "react-query";
import { BASE_URL } from "../../baseURL";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function useUpdateCoupon() {
  const navigate = useNavigate();
  return useMutation(async (formData) => {
    console.log("Edit Form coupon being submitted:", formData);
    try {
      const res = await axios.post(`${BASE_URL}/api/update-coupons/${formData._id}`, formData, {
        headers: {
          "Content-Type": "application/json", 
        },
      });
      toast.success("coupon updated successfully");
   navigate(`/admin/coupons`);
      return res.data;
    } catch (error) {
      console.error(
        "Error Updating coupon:",
        error.response?.data?.message || error.message
      ); 
      toast.warning(error.response?.data?.message || error.message); 
      throw new Error(error.response?.data?.message || "Error updating coupon"); 
    }
  });
}
