import axiosClient from "./axiosClient";

export const fetchFootfall = async (payload) => {
  const { data } = await axiosClient.post("/analytics/footfall", payload);
  return data;
};

export const fetchDwell = async (payload) => {
  const { data } = await axiosClient.post("/analytics/dwell", payload);
  return data;
};

export const fetchOccupancy = async (payload) => {
  const { data } = await axiosClient.post("/analytics/occupancy", payload);
  return data;
};

export const fetchDemographics = async (payload) => {
  const { data } = await axiosClient.post("/analytics/demographics", payload);
  return data;
};

export const fetchEntryExitLogs = async (payload) => {
  const { data } = await axiosClient.post("/analytics/entry-exit", payload);
  return data;
};

export const getTodayFootfall = fetchFootfall;
export const getAverageDwellTime = fetchDwell;
export const getOccupancyData = fetchOccupancy;
export const getDemographicsData = fetchDemographics;

export default axiosClient;
