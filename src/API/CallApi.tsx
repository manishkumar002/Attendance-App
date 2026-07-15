import axios from 'axios';

const api = axios.create({
  baseURL: 'https://cloudta.in//WebService.asmx',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

export const post = async (url:string, data:object) => {
  try {
    const response = await api.post(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const UploadProfile = async (url:string, data:object) => {
  try {
    const response = await api.post(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};
