import axios from 'axios';
import React from 'react';
import { useQuery } from 'react-query';
import { BASE_URL } from '../../baseURL';
import { toast } from 'react-toastify';

export default function useGetSingleCoupon(couponId) {
  // console.log("Category ID", couponId);
  return useQuery(
    ['SingleCoupon', couponId],
    async () => {
      if (!couponId) throw new Error('Coupon ID is required');
      try {
        const res = await axios.get(`${BASE_URL}/api/coupons/${couponId}`);
        return res.data.coupon;
      } catch (error) {
        toast.error('Failed to fetch coupon data');
        throw error;
      }
    },
    {
      enabled: !!couponId,
      retry: 2,
    }
  );
}
