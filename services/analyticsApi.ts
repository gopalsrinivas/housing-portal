import axios from "axios";

const FASTAPI_URL =
  process.env
    .NEXT_PUBLIC_FASTAPI_URL;

export const getModelInfo =
  async () => {

    const response =
      await axios.get(
        `${FASTAPI_URL}/model-info`
      );

    return response.data;
  };