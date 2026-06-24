import axios from "axios";

export const getModelInfo = async () => {
  const response = await axios.get(
    "http://127.0.0.1:8000/model-info"
  );

  return response.data;
};