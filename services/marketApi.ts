import axios from "axios";

const API =
  process.env
    .NEXT_PUBLIC_SPRINGBOOT_URL;

export const getMarketSummary =
  async () => {

    const response =
      await axios.get(
        `${API}/api/market-summary`
      );

    return response.data;
  };

export const getMarketSegments =
  async () => {

    const response =
      await axios.get(
        `${API}/api/market-segments`
      );

    return response.data;
  };

export const getMarketTrends =
  async () => {

    const response =
      await axios.get(
        `${API}/api/market-trends`
      );

    return response.data;
  };

export const runWhatIfAnalysis =
  async (
    medianIncome: number,
    houseAge: number
  ) => {

    const response =
      await axios.post(
        `${API}/api/what-if-analysis`,
        {
          medianIncome,
          houseAge,
        }
      );

    return response.data;
  };

export const downloadMarketCsv =
  async () => {

    const response =
      await fetch(
        `${API}/api/export/csv`
      );

    const blob =
      await response.blob();

    const url =
      window.URL.createObjectURL(
        blob
      );

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "market-analysis.csv";

    document.body.appendChild(
      link
    );

    link.click();

    link.remove();

    window.URL.revokeObjectURL(
      url
    );
  };