import { useMutation } from "react-query";
import { BASE_URL } from "../../baseURL";
import { toast } from "react-toastify";
import axios from "axios";
export default function useUpdateCategory() {
  return useMutation(async (formData) => {
    console.log("Edit Form Category being submitted:", formData);
    try {
      const res = await axios.put(`${BASE_URL}/api/categories/${formData._id}`, formData, {
        headers: {
          "Content-Type": "application/json", 
        },
      });
      toast.success("Category updated successfully");
   
      return res.data;
    } catch (error) {
      console.error(
        "Error Updating Category:",
        error.response?.data?.message || error.message
      ); 
      toast.warning(error.response?.data?.message || error.message); 
      throw new Error(error.response?.data?.message || "Error updating store"); 
    }
  });
}
