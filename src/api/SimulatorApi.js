import axiosClient from './axiosClient';

const simulatorApi = {
  startSimulator: async (payload = {}) => {
    const response = await axiosClient.post('/simulator/start', payload);
    return response.data;
  },

  stopSimulator: async () => {
    const response = await axiosClient.post('/simulator/stop');
    return response.data;
  },

  getStatus: async () => {
    const response = await axiosClient.get('/simulator/status');
    return response.data;
  },
};

export default simulatorApi;


