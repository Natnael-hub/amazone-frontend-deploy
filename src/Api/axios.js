import axios from "axios";

const axiosInstance = axios.create({
    //deployed version of firebase function
    baseURL:"http://127.0.0.1:5001/clone-fb0db/us-central1/api",
    //deployed version of amazon server on render.com
    // baseURL: "https://amazon-api-deploy-eg3u.onrender.com/"

})
export {axiosInstance}