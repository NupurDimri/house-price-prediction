
import { useState } from "react";
import axios from "axios";

function App() {

  // Property form data
  const initialFormData = {
    City: "",
    Locality: "",
    Property_Type: "",
    BHK: "",
    Size_sqft: "",
    Property_Age: "",
    Furnishing_Status: "",
    Parking: "",
    Metro_Distance_km: "",
    School_Distance_km: "",
    Hospital_Distance_km: "",
    Location_Rating: "",
    Amenities_Score: ""
  };

  const [formData, setFormData] = useState(initialFormData);

  // Prediction states
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");

  // Dropdown options from dataset
  const dropdownOptions = {
    City: [
      "Bengaluru",
      "Hyderabad",
      "Chandigarh",
      "Delhi",
      "Pune",
      "Mumbai"
    ],

    Property_Type: [
      "Apartment",
      "Villa",
      "Independent House",
      "Penthouse",
      "Builder Floor"
    ],

    Furnishing_Status: [
      "Unfurnished",
      "Furnished",
      "Semi-Furnished"
    ]
  };

  // Numeric fields
  const numericFields = [
    "BHK",
    "Size_sqft",
    "Property_Age",
    "Parking",
    "Metro_Distance_km",
    "School_Distance_km",
    "Hospital_Distance_km",
    "Location_Rating",
    "Amenities_Score"
  ];

  // Form field definitions
  const fields = [
    {
      name: "City",
      label: "City",
      type: "select"
    },
    {
      name: "Locality",
      label: "Locality",
      type: "text",
      placeholder: "Enter locality"
    },
    {
      name: "Property_Type",
      label: "Property Type",
      type: "select"
    },
    {
      name: "BHK",
      label: "BHK",
      type: "number",
      placeholder: "e.g. 3"
    },
    {
      name: "Size_sqft",
      label: "Area (sqft)",
      type: "number",
      placeholder: "e.g. 1200"
    },
    {
      name: "Property_Age",
      label: "Property Age (years)",
      type: "number",
      placeholder: "e.g. 5"
    },
    {
      name: "Furnishing_Status",
      label: "Furnishing Status",
      type: "select"
    },
    {
      name: "Parking",
      label: "Parking",
      type: "number",
      placeholder: "e.g. 1"
    },
    {
      name: "Metro_Distance_km",
      label: "Metro Distance (km)",
      type: "number",
      placeholder: "e.g. 1.5",
      step: "any"
    },
    {
      name: "School_Distance_km",
      label: "School Distance (km)",
      type: "number",
      placeholder: "e.g. 2",
      step: "any"
    },
    {
      name: "Hospital_Distance_km",
      label: "Hospital Distance (km)",
      type: "number",
      placeholder: "e.g. 3",
      step: "any"
    },
    {
      name: "Location_Rating",
      label: "Location Rating",
      type: "number",
      placeholder: "e.g. 8",
      step: "any"
    },
    {
      name: "Amenities_Score",
      label: "Amenities Score",
      type: "number",
      placeholder: "e.g. 7",
      step: "any"
    }
  ];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setPrediction(null);
    setError("");
  };

  // Reset form
  const handleReset = () => {
    setFormData(initialFormData);
    setPrediction(null);
    setError("");
  };

  // Format Indian currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(price);
  };

  // Submit property data to Flask
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setPrediction(null);
    setError("");

    try {
      const payload = { ...formData };

      // Convert numeric values from strings to numbers
      numericFields.forEach((field) => {
        payload[field] = Number(payload[field]);
      });

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        payload
      );

      setPrediction(response.data.predicted_price);

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Unable to connect to the server. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-2">

            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <span className="text-2xl">⌂</span>
            </div>

            <h1 className="text-xl font-bold text-slate-800">
              Home<span className="text-blue-600">Predict</span>
            </h1>

          </div>

          <span className="hidden sm:block text-sm text-slate-500">
            AI-Powered Property Valuation
          </span>

        </div>

      </nav>


      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white">

        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">

          <p className="text-blue-400 font-semibold mb-4 tracking-wider">
            SMART REAL ESTATE ESTIMATION
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            Discover the estimated value of your dream home.
          </h2>

          <p className="text-slate-300 mt-5 max-w-2xl leading-7">
            Enter your property details and let our Machine Learning
            model estimate its price based on property features
            and location information.
          </p>

          <a
            href="#prediction-form"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700
            text-white px-7 py-3 rounded-lg font-semibold transition"
          >
            Predict Property Price →
          </a>

        </div>

      </section>


      {/* PROPERTY FORM */}
      <main
        id="prediction-form"
        className="max-w-5xl mx-auto px-6 py-14"
      >

        <div className="text-center mb-10">

          <p className="text-blue-600 font-semibold text-sm tracking-wider">
            PROPERTY INFORMATION
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Enter Your Property Details
          </h2>

          <p className="text-slate-500 mt-3">
            Complete all fields to get your estimated house price.
          </p>

        </div>


        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg border
          border-slate-200 p-6 md:p-10"
        >

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {fields.map((field) => (

              <div key={field.name}>

                <label
                  htmlFor={field.name}
                  className="block text-sm font-semibold
                  text-slate-700 mb-2"
                >
                  {field.label}
                </label>

                {dropdownOptions[field.name] ? (

                  <select
                    id={field.name}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300
                    rounded-lg px-4 py-3 bg-white outline-none
                    focus:ring-2 focus:ring-blue-500
                    focus:border-blue-500 transition"
                  >

                    <option value="">
                      Select {field.label}
                    </option>

                    {dropdownOptions[field.name].map((option) => (

                      <option key={option} value={option}>
                        {option}
                      </option>

                    ))}

                  </select>

                ) : (

                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    min={field.type === "number" ? "0" : undefined}
                    step={field.step || "1"}
                    className="w-full border border-slate-300
                    rounded-lg px-4 py-3 outline-none
                    focus:ring-2 focus:ring-blue-500
                    focus:border-blue-500 transition"
                  />

                )}

              </div>

            ))}

          </div>


          {/* ERROR MESSAGE */}
          {error && (

            <div className="mt-6 p-4 bg-red-50 text-red-700
            border border-red-200 rounded-lg">

              {error}

            </div>

          )}


          {/* BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700
              disabled:bg-blue-300 text-white font-semibold
              py-4 rounded-lg transition shadow-md"
            >

              {loading ? "Predicting..." : "Predict House Price →"}

            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="border border-slate-300
              text-slate-700 font-semibold py-4 rounded-lg
              hover:bg-slate-100 transition"
            >

              Reset Form

            </button>

          </div>


          {/* PREDICTION RESULT */}
          {prediction !== null && (

            <div className="mt-8 p-8 bg-blue-50
            border border-blue-200 rounded-xl text-center">

              <div className="text-4xl mb-3">
                🏠
              </div>

              <p className="text-slate-600 font-medium">
                Estimated Property Price
              </p>

              <h3 className="text-3xl md:text-4xl
              font-bold text-blue-700 mt-3">
                {formatPrice(prediction)}
              </h3>

              <p className="text-sm text-slate-500 mt-3">
                Prediction generated successfully by our ML model.
              </p>

              <p className="text-xs text-slate-400 mt-2">
                This is an estimated value, not a guaranteed market price.
              </p>

            </div>

          )}

        </form>

      </main>


      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-6 text-center">

        <p className="text-sm">
          © 2026 HomePredict | Machine Learning House Price Prediction
        </p>

      </footer>

    </div>
  );
}

export default App;
