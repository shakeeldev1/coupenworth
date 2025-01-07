import { useMutation } from "react-query";
import { BASE_URL } from "../../baseURL";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function useAddCategory() {
  const navigate = useNavigate();

  return useMutation(async (formData) => {
    // console.log("Form Data being submitted:", formData);
    try {
      const res = await axios.post(
        `${BASE_URL}/api/create-category`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Category added successfully");
      navigate(`/admin/categories`);
      // console.log(res);
      // console.log(res.data);
      return res.data;
    } catch (error) {
      console.error(
        "Error uploading category:",
        error.response?.data?.message || error.message
      );
      toast.warning(error.response?.data?.message || error.message);
      throw new Error(
        error.response?.data?.message || "Error uploading category"
      );
    }
  });
}
