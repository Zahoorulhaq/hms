import { useQuery } from '@tanstack/react-query';
import { GET_REQUEST, POST_REQUEST } from '@/server/https';
import { BOOKINGS } from '@/server/endpoints';
import { rangeStart, rangeEnd } from '@/utils/dateRange';

export const GetPays = ({ filters, sort }: { filters: any, sort?:any }) => {
  // Only send filter — no select, no group, no include
  const params = {
    filter: JSON.stringify(filters),
   
  };

  const { isLoading, data, error, refetch } = useQuery({
    queryKey: [BOOKINGS.STATS, params],  // use filters not params as key
    queryFn: async () => {
      const { data }: any = await GET_REQUEST(BOOKINGS.STATS, params);
      return data.data;
    },
    enabled: !!filters,  // don't run if filters not ready
  });

  return { isLoading, data, error, refetch };
};
export const GetBookings = ({ page, limit, filters, sort }: {page:number, limit:number, filters: any, sort?:any }) => {

  // Only send filter — no select, no group, no include
  const params = {
    filter: filters,
    page,
    limit,
    sort: JSON.stringify(sort || { created_at: 'desc' }),
    include: JSON.stringify([{
      name:'rooms',
      select:[]
    }]),
  };

  const { isLoading, data, error, refetch } = useQuery({
    queryKey: [BOOKINGS.INDEX, params],  // use filters not params as key
    queryFn: async () => {
      const { data }: any = await GET_REQUEST(BOOKINGS.INDEX, params);
      return data.data;
    },
    enabled: !!filters,  // don't run if filters not ready
  });

  return { isLoading, data, error, refetch };
};
export const BookingChart = (year: number = new Date().getFullYear()) => {
    const params = {
  filter: JSON.stringify({
    AND: [
      // whole selected year by check-in date (1 Jan 00:00 → 31 Dec 23:59:59.999)
      { field: 'check_in', op: '>=', value: rangeStart(new Date(year, 0, 1)) },
      { field: 'check_in', op: '<=', value: rangeEnd(new Date(year, 11, 31)) },
    ]
  }),
  
  group: JSON.stringify(['month']),  // group by month
};
  const { isLoading, data, error,refetch } = useQuery({
    queryKey: [BOOKINGS.CHART, params],
    queryFn: async () => {
      const { data }: any = await GET_REQUEST(BOOKINGS.CHART, params);
      return data.data;
    },
  });

  return { isLoading, data, error,refetch };
};

export const AddBooking = async (bookingData: any) => {
  const { data }: any = await POST_REQUEST(BOOKINGS.INDEX, bookingData);
  return data.data;
};