import axios from "axios";

export const predictPrice = async (data: any) => {
  const payload = {
    features: [
      Number(data.square_footage),
      Number(data.bedrooms),
      Number(data.bathrooms),
      Number(data.year_built),
      Number(data.lot_size),
      Number(data.distance_to_city_center),
      Number(data.school_rating),
    ],
  };

  console.log("Sending Payload:", payload);

  const response = await axios.post(
    "http://127.0.0.1:8000/predict",
    payload
  );

  console.log("Response:", response.data);

  return response.data;
};