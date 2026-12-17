import axiosClient from './axiosClient';

const sitesApi = {
  getAllSites: async () => {
    const response = await axiosClient.get('/sites');
    return response.data;
  },

  getSiteById: async (siteId) => {
    const response = await axiosClient.get(`/sites/${siteId}`);
    return response.data;
  },

  getSiteZones: async (siteId) => {
    const response = await axiosClient.get(`/sites/${siteId}/zones`);
    return response.data;
  },
};

export default sitesApi;


