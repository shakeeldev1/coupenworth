import { useMutation } from "react-query";
import { BASE_URL } from "../../baseURL";
import { toast } from "react-toastify";
import axios from "axios";
export default function useUpdateStore() {
  return useMutation(async (formData) => {
    // console.log("Edit Form Data being submitted:", formData);
    try {
      const res = await axios.post(`${BASE_URL}/api/edit-store`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Store updated successfully");
    //   console.log(res);
    //   console.log(res.data);
      return res.data;
    } catch (error) {
      console.error(
        "Error Updating Store:",
        error.response?.data?.message || error.message
      ); 
      toast.warning(error.response?.data?.message || error.message); 
      throw new Error(error.response?.data?.message || "Error updating store"); 
    }
  });
}
