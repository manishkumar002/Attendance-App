import axios from 'axios';
export const basicUrl='https://smarttech-india.co.in/'
//export const basicUrl='http://192.168.1.108:9043/'
export const postAPI = async (url:string,data:object) => {
  try {
    const baseUrl = "https://smarttech-india.co.in/Attendance_API/";
    //const baseUrl = "http://192.168.1.108:9043/Attendance_API/";
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const post = async (url:string,data:object) => {
  try {
    const baseUrl = "https://smarttech-india.co.in/Attendance_API/";
    //const baseUrl = "http://192.168.1.108:9043";
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};
export const postdevice = async (url:string,data:object) => {
  try {
    const baseUrl = "https://smarttech-india.co.in/";
    //const baseUrl = "http://192.168.1.108:9043";
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};
export const getApi=async(url:string)=>{
  try {
    const baseUrl = "https://smarttech-india.co.in/Attendance_API/";
    //const baseUrl = "http://192.168.1.108:9043/Attendance_API/";
    const response = await axios.get(baseUrl + url);
    return response.data;
  } catch (error) {
    throw error;
  }
}
