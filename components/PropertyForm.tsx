"use client";

import { useForm } from "react-hook-form";
import PredictionResult from "./PredictionResult";
import HistoryTable from "./HistoryTable";
import PredictionBarChart from "./PredictionBarChart";
import ComparisonTable from "./ComparisonTable";
import SummaryCards from "./SummaryCards";
import ExportCSVButton from "./ExportCSVButton";
import usePrediction from "@/hooks/usePrediction";
import ExportPDFButton from "./ExportPDFButton";
import WhatIfAnalysis from "./WhatIfAnalysis";
import { toast } from "react-hot-toast";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";



export default function PropertyForm() {
  const {
    predictedPrice,
    history,
    loading,
    error,
    getPrediction,
  } = usePrediction();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
  try {
    await getPrediction(data);

    toast.success(
      "Property Price Predicted Successfully!"
    );

    // Form Clear
    reset();

  } catch (error) {
    console.error(error);

    toast.error(
      "Failed to Predict Property Price"
    );
  }
};

  const inputStyle =
    "w-full border border-gray-300 rounded-lg p-4 text-black text-lg font-medium bg-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 bg-white p-8 rounded-xl shadow-xl border border-gray-200 max-w-3xl"
      >
        <h2 className="text-2xl font-bold text-gray-800">
          Enter Property Details
        </h2>

        {/* Square Footage */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Square Footage
          </label>

          <input
            type="number"
            placeholder="Example: 1550"
            {...register("square_footage", { required: true })}
            className={inputStyle}
          />

          {errors.square_footage && (
            <p className="text-red-500 mt-1">
              Square Footage is required
            </p>
          )}
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Bedrooms
          </label>

          <input
            type="number"
            placeholder="Example: 3"
            {...register("bedrooms", { required: true })}
            className={inputStyle}
          />

          {errors.bedrooms && (
            <p className="text-red-500 mt-1">
              Bedrooms is required
            </p>
          )}
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Bathrooms
          </label>

          <input
            type="number"
            placeholder="Example: 2"
            {...register("bathrooms", { required: true })}
            className={inputStyle}
          />

          {errors.bathrooms && (
            <p className="text-red-500 mt-1">
              Bathrooms is required
            </p>
          )}
        </div>

        {/* Year Built */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Year Built
          </label>

          <input
            type="number"
            placeholder="Example: 1997"
            {...register("year_built", { required: true })}
            className={inputStyle}
          />

          {errors.year_built && (
            <p className="text-red-500 mt-1">
              Year Built is required
            </p>
          )}
        </div>

        {/* Lot Size */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Lot Size
          </label>

          <input
            type="number"
            placeholder="Example: 6800"
            {...register("lot_size", { required: true })}
            className={inputStyle}
          />

          {errors.lot_size && (
            <p className="text-red-500 mt-1">
              Lot Size is required
            </p>
          )}
        </div>

        {/* Distance */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Distance To City Center
          </label>

          <input
            type="number"
            step="0.1"
            placeholder="Example: 4"
            {...register("distance_to_city_center", {
              required: true,
            })}
            className={inputStyle}
          />

          {errors.distance_to_city_center && (
            <p className="text-red-500 mt-1">
              Distance is required
            </p>
          )}
        </div>

        {/* School Rating */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            School Rating
          </label>

          <input
            type="number"
            step="0.1"
            placeholder="Example: 7.6"
            {...register("school_rating", {
              required: true,
            })}
            className={inputStyle}
          />

          {errors.school_rating && (
            <p className="text-red-500 mt-1">
              School Rating is required
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-bold
            text-lg
            py-4
            rounded-lg
            transition-all
            duration-300
            shadow-md
            disabled:bg-gray-400
            disabled:cursor-not-allowed
          "
        >
          {loading
            ? "Predicting..."
            : "Predict Property Price"}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {predictedPrice && (
        <PredictionResult price={predictedPrice} />
      )}

      <WhatIfAnalysis
        predictedPrice={predictedPrice}
        />

      <HistoryTable history={history} />

      <ExportCSVButton history={history} />

      <ExportPDFButton history={history} />

      <SummaryCards history={history} />

      <PredictionBarChart history={history} />

      <ComparisonTable history={history} />
    </>
  );
}