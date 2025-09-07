// import { useContext, useState } from "react";
// import axios from "axios";
// import {
//   FiSearch,
//   FiDownload,
//   FiLoader,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiMapPin,
//   FiUnlock,
// } from "react-icons/fi";
// import { useNavigate } from "react-router-dom";
// import { UserContext } from "../UserContext";

// function Hero() {
//   const navigate = useNavigate();
//   const { decodedToken } = useContext(UserContext);
//   const [location, setLocation] = useState("");
//   const [leadCount, setLeadCount] = useState(10);
//   const [businessCategory, setBusinessCategory] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [status, setStatus] = useState({ message: "", type: "" });
//   const [downloadProgress, setDownloadProgress] = useState(0);
//   const [hasUsedFreeTry, setHasUsedFreeTry] = useState(
//     localStorage.getItem("hasUsedFreeTry") === "true"
//   );

//   const businessCategories = [
//     "dentist",
//     "doctor",
//     "lawyer",
//     "restaurant",
//     "hotel",
//     "spa",
//     "gym",
//     "pharmacy",
//     "real estate",
//     "accountant",
//     "architect",
//     "auto repair",
//     "bakery",
//     "bank",
//     "bar",
//     "beauty salon",
//     "cafe",
//     "car dealer",
//     "clinic",
//     "contractor",
//     "electrician",
//     "florist",
//     "furniture store",
//     "hair salon",
//     "insurance",
//     "jewelry",
//     "laundry",
//     "locksmith",
//     "mechanic",
//     "moving company",
//     "painter",
//     "plumber",
//     "roofer",
//     "school",
//     "shoe store",
//     "tailor",
//     "taxi",
//     "travel agency",
//     "veterinarian",
//     "web design",
//     "wedding planner",
//     "wholesaler",
//     "yoga studio",
//   ];

//   const leadCountOptions = [
//     { value: 10, label: "10 leads", locked: false },
//     { value: 50, label: "50 leads", locked: true },
//     { value: 100, label: "100 leads", locked: true },
//     { value: 200, label: "200 leads", locked: true },
//     { value: 400, label: "400 leads", locked: true },
//   ];

//   const handleLeadCountChange = (value) => {
//     // If user is not logged in and selects a locked option
//     if (value > 10 && !decodedToken) {
//       if (
//         confirm(
//           "You need to create an account to access more leads. Sign up now?"
//         )
//       ) {
//         navigate("/signup");
//       }
//       return;
//     }

//     // If user has used their free try and isn't premium
//     if (
//       hasUsedFreeTry &&
//       value > 10 &&
//       (!decodedToken || decodedToken.role !== "premium")
//     ) {
//       alert("Please upgrade your account to access more leads");
//       return;
//     }

//     setLeadCount(value);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Check if user has used their free try
//     if (leadCount > 10 && !decodedToken && hasUsedFreeTry) {
//       alert("Please sign up to access more leads");
//       navigate("/signup");
//       return;
//     }

//     setIsLoading(true);
//     setStatus({ message: "Scraping data...", type: "loading" });
//     setDownloadProgress(0);

//     try {
//       const response = await axios.post(
//         "http://localhost:3000/api/scrape",
//         {
//           location,
//           leadCount,
//           businessCategory,
//         },
//         {
//           responseType: "blob",
//           onDownloadProgress: (progressEvent) => {
//             const percentCompleted = Math.round(
//               (progressEvent.loaded * 100) / (progressEvent.total || 10000000)
//             );
//             setDownloadProgress(percentCompleted);
//           },
//         }
//       );

//       // Mark free try as used if they used more than 10 leads
//       if (leadCount > 10 && !decodedToken) {
//         setHasUsedFreeTry(true);
//         localStorage.setItem("hasUsedFreeTry", "true");
//       }

//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement("a");
//       link.href = url;
//       link.setAttribute(
//         "download",
//         `${businessCategory}_${location}_results.csv`
//       );
//       document.body.appendChild(link);
//       link.click();
//       link.parentNode.removeChild(link);

//       setStatus({
//         message: "Download complete!",
//         type: "success",
//         filename: `${businessCategory}_${location}_results.csv`,
//       });
//     } catch (error) {
//       setStatus({
//         message: error.response?.data?.error || "Scraping failed",
//         type: "error",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const statusColors = {
//     loading: "bg-blue-900/20 text-blue-400",
//     success: "bg-green-900/20 text-green-400",
//     error: "bg-red-900/20 text-red-400",
//   };

//   return (
//     <div className="relative min-h-screen w-full mt-32 overflow-hidden bg-black">
//       {/* Noisy background overlay */}
//       <div className="noisy"></div>

//       {/* Content container */}
//       <div className="relative z-10">
//         {/* Header */}
//         <header className="bg-gradient-to-r from-blue-900/80 to-indigo-900/80 text-white py-12 px-4 text-center border-b border-white/10">
//           <h1 className="text-5xl font-bold mb-3 font-modern-negra">
//             Find Business Leads with AI
//           </h1>
//           <p className="text-xl opacity-90 font-sans">
//             Discover and enrich business data with our powerful AI-driven lead
//             finder. Search for businesses and get detailed information
//             instantly.
//           </p>
//         </header>

//         {/* Main Content */}
//         <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
//           {/* Search Card */}
//           <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-lg p-8 mb-12 border border-white/10">
//             <form onSubmit={handleSubmit} className="flex flex-col gap-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {/* Business Category Select */}
//                 <div>
//                   <label
//                     htmlFor="business-category"
//                     className="block text-sm font-medium text-gray-300 mb-2"
//                   >
//                     Business Category
//                   </label>
//                   <select
//                     id="business-category"
//                     value={businessCategory}
//                     onChange={(e) => setBusinessCategory(e.target.value)}
//                     className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-white font-sans"
//                     disabled={isLoading}
//                     type="multiple"
//                   >
//                     {businessCategories.map((category) => (
//                       <option key={category} value={category}>
//                         {category.charAt(0).toUpperCase() + category.slice(1)}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Lead Count Select */}
//                 <div>
//                   <label
//                     htmlFor="lead-count"
//                     className="block text-sm font-medium text-gray-300 mb-2"
//                   >
//                     Number of Leads
//                   </label>
//                   <select
//                     id="lead-count"
//                     value={leadCount}
//                     onChange={(e) =>
//                       handleLeadCountChange(Number(e.target.value))
//                     }
//                     className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-white font-sans"
//                     disabled={isLoading}
//                   >
//                     {leadCountOptions.map((option) => (
//                       <option
//                         key={option.value}
//                         value={option.value}
//                         disabled={
//                           option.locked && !decodedToken && hasUsedFreeTry
//                         }
//                       >
//                         {option.label}
//                         {option.locked && !decodedToken && (
//                           <span className="ml-2">
//                             {hasUsedFreeTry ? (
//                               <FiLock className="inline text-yellow-400" />
//                             ) : (
//                               <FiUnlock className="inline text-green-400" />
//                             )}
//                           </span>
//                         )}
//                       </option>
//                     ))}
//                   </select>
//                   {leadCount > 10 && !decodedToken && !hasUsedFreeTry && (
//                     <p className="mt-2 text-sm text-green-400">
//                       You get one free try with {leadCount} leads!
//                     </p>
//                   )}
//                   {hasUsedFreeTry && !decodedToken && (
//                     <p className="mt-2 text-sm text-yellow-400">
//                       You've used your free try.{" "}
//                       <button
//                         onClick={() => navigate("/signup")}
//                         className="text-blue-400 hover:underline"
//                       >
//                         Sign up
//                       </button>{" "}
//                       to access more leads.
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="relative">
//                   <FiMapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     value={location}
//                     onChange={(e) => setLocation(e.target.value)}
//                     placeholder="Location (e.g., 'Marrakech, Morocco')"
//                     className="w-full pl-12 pr-6 py-3 bg-black/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-white placeholder-gray-400 font-sans"
//                     disabled={isLoading}
//                   />
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className={`flex items-center justify-center gap-3 px-8 py-4 rounded-lg font-medium transition-all duration-300 ${
//                   isLoading
//                     ? "bg-gray-700 cursor-not-allowed"
//                     : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30"
//                 } text-white font-sans`}
//               >
//                 {isLoading ? (
//                   <>
//                     <FiLoader className="animate-spin text-xl" />
//                     Processing...
//                   </>
//                 ) : (
//                   <>
//                     <FiDownload className="text-xl" />
//                     Find & Export Leads
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Status Message */}
//             {status.message && (
//               <div
//                 className={`mt-6 flex items-center gap-3 p-4 rounded-lg ${
//                   statusColors[status.type]
//                 } border border-white/10`}
//               >
//                 {status.type === "loading" && (
//                   <FiLoader className="animate-spin text-xl" />
//                 )}
//                 {status.type === "success" && (
//                   <FiCheckCircle className="text-xl" />
//                 )}
//                 {status.type === "error" && (
//                   <FiAlertCircle className="text-xl" />
//                 )}
//                 <span className="font-sans">{status.message}</span>
//                 {status.type === "success" && (
//                   <div className="w-full mt-3 bg-gray-800 rounded-full h-2">
//                     <div
//                       className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
//                       style={{ width: `${downloadProgress}%` }}
//                     ></div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Features Section */}
//           <div className="mb-16">
//             <h2 className="text-3xl font-bold text-center mb-12 text-white font-serif">
//               How It Works
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//               {/* Feature 1 */}
//               <div className="bg-white/5 backdrop-blur-md p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-white/10 hover:border-white/20">
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold mb-6 text-xl font-sans">
//                   1
//                 </div>
//                 <h3 className="text-2xl font-semibold mb-3 text-white font-serif">
//                   Select Your Criteria
//                 </h3>
//                 <p className="text-gray-300 font-sans">
//                   Choose business type, location, and number of leads needed
//                 </p>
//               </div>

//               {/* Feature 2 */}
//               <div className="bg-white/5 backdrop-blur-md p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-white/10 hover:border-white/20">
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold mb-6 text-xl font-sans">
//                   2
//                 </div>
//                 <h3 className="text-2xl font-semibold mb-3 text-white font-serif">
//                   AI-Powered Search
//                 </h3>
//                 <p className="text-gray-300 font-sans">
//                   Our system finds and verifies business leads automatically
//                 </p>
//               </div>

//               {/* Feature 3 */}
//               <div className="bg-white/5 backdrop-blur-md p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-white/10 hover:border-white/20">
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold mb-6 text-xl font-sans">
//                   3
//                 </div>
//                 <h3 className="text-2xl font-semibold mb-3 text-white font-serif">
//                   Export & Connect
//                 </h3>
//                 <p className="text-gray-300 font-sans">
//                   Get detailed contact information ready for your CRM or
//                   outreach
//                 </p>
//               </div>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default Hero;


import { useContext, useState, useEffect } from "react";
import axios from "axios";
import {
  FiSearch,
  FiDownload,
  FiLoader,
  FiCheckCircle,
  FiAlertCircle,
  FiMapPin,
  FiUnlock,
  FiX,
  FiExternalLink
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";
import { saveAs } from 'file-saver';

function Hero() {
  const navigate = useNavigate();
  const { decodedToken } = useContext(UserContext);
  const [location, setLocation] = useState("");
  const [leadCount, setLeadCount] = useState(10);
  const [businessCategory, setBusinessCategory] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [hasUsedFreeTry, setHasUsedFreeTry] = useState(
    localStorage.getItem("hasUsedFreeTry") === "true"
  );
  const [leads, setLeads] = useState([]);
  const [showTable, setShowTable] = useState(false);

  const businessCategories = [
       "dentist",
    "doctor",
    "lawyer",
    "restaurant",
    "hotel",
    "spa",
    "gym",
    "pharmacy",
    "real estate",
    "accountant",
    "architect",
    "auto repair",
    "bakery",
    "bank",
    "bar",
    "beauty salon",
    "cafe",
    "car dealer",
    "clinic",
    "contractor",
    "electrician",
    "florist",
    "furniture store",
    "hair salon",
    "insurance",
    "jewelry",
    "laundry",
    "locksmith",
    "mechanic",
    "moving company",
    "painter",
    "plumber",
    "roofer",
    "school",
    "shoe store",
    "tailor",
    "taxi",
    "travel agency",
    "veterinarian",
    "web design",
    "wedding planner",
    "wholesaler",
    "yoga studio",
  ];

  const leadCountOptions = [
    { value: 10, label: "10 leads", locked: false },
    { value: 50, label: "50 leads", locked: true },
    { value: 100, label: "100 leads", locked: true },
    { value: 200, label: "200 leads", locked: true },
    { value: 400, label: "400 leads", locked: true },
  ];

  const handleLeadCountChange = (value) => {
    if (value > 10 && !decodedToken) {
      if (confirm("You need to create an account to access more leads. Sign up now?")) {
        navigate("/signup");
      }
      return;
    }

    if (hasUsedFreeTry && value > 10 && (!decodedToken || decodedToken.role !== "premium")) {
      alert("Please upgrade your account to access more leads");
      return;
    }

    setLeadCount(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (leadCount > 10 && !decodedToken && hasUsedFreeTry) {
      alert("Please sign up to access more leads");
      navigate("/signup");
      return;
    }

    setIsLoading(true);
    setStatus({ message: "Scraping data...", type: "loading" });
    setDownloadProgress(0);
    setShowTable(false);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/scrape",
        {
          location,
          leadCount,
          businessCategory,
        },
        {
          headers: {
            Accept: "application/json" // Request JSON initially to show in table
          }
        }
      );

      // Mark free try as used if they used more than 10 leads
      if (leadCount > 10 && !decodedToken) {
        setHasUsedFreeTry(true);
        localStorage.setItem("hasUsedFreeTry", "true");
      }

      // Set the leads data and show table
      setLeads(response.data.leads || []);
      setShowTable(true);

      setStatus({
        message: `Found ${response.data.count} leads!`,
        type: "success",
      });

    } catch (error) {
      setStatus({
        message: error.response?.data?.error || "Scraping failed",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const exportToCSV = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/scrape",
        {
          location,
          leadCount,
          businessCategory,
        },
        {
          responseType: "blob",
          onDownloadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 10000000)
            );
            setDownloadProgress(percentCompleted);
          },
        }
      );

      const blob = new Blob([response.data], { type: "text/csv" });
      saveAs(blob, `${businessCategory}_${location}_results.csv`);

      setStatus({
        message: "Download complete!",
        type: "success",
      });
    } catch (error) {
      setStatus({
        message: "Export failed",
        type: "error",
      });
    }
  };

  const statusColors = {
    loading: "bg-blue-900/20 text-blue-400",
    success: "bg-green-900/20 text-green-400",
    error: "bg-red-900/20 text-red-400",
  };

  return (
    <div className="relative min-h-screen w-full mt-32 overflow-hidden bg-black">
      {/* Noisy background overlay */}
      <div className="noisy"></div>

      {/* Content container */}
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-900/80 to-indigo-900/80 text-white py-12 px-4 text-center border-b border-white/10">
          <h1 className="text-5xl font-bold mb-3 font-modern-negra">
            Google Maps Lead Scraper
          </h1>
          <p className="text-xl opacity-90 font-sans">
            Extract business leads from Google Maps with contact details
          </p>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
          {/* Search Card */}
          <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-lg p-8 mb-12 border border-white/10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {/* Business Category Select */}
                 <div>
                   <label
                    htmlFor="business-category"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Business Category
                  </label>
                  <select
                    id="business-category"
                    value={businessCategory}
                    onChange={(e) => setBusinessCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-white font-sans"
                    disabled={isLoading}
                    type="multiple"
                  >
                    {businessCategories.map((category) => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Lead Count Select */}
                <div>
                  <label
                    htmlFor="lead-count"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Number of Leads
                  </label>
                  <select
                    id="lead-count"
                    value={leadCount}
                    onChange={(e) =>
                      handleLeadCountChange(Number(e.target.value))
                    }
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-white font-sans"
                    disabled={isLoading}
                  >
                    {leadCountOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        disabled={
                          option.locked && !decodedToken && hasUsedFreeTry
                        }
                      >
                        {option.label}
                        {option.locked && !decodedToken && (
                          <span className="ml-2">
                            {hasUsedFreeTry ? (
                              <FiLock className="inline text-yellow-400" />
                            ) : (
                              <FiUnlock className="inline text-green-400" />
                            )}
                          </span>
                        )}
                      </option>
                    ))}
                  </select>
                  {leadCount > 10 && !decodedToken && !hasUsedFreeTry && (
                    <p className="mt-2 text-sm text-green-400">
                      You get one free try with {leadCount} leads!
                    </p>
                  )}
                  {hasUsedFreeTry && !decodedToken && (
                    <p className="mt-2 text-sm text-yellow-400">
                      You've used your free try.{" "}
                      <button
                        onClick={() => navigate("/signup")}
                        className="text-blue-400 hover:underline"
                      >
                        Sign up
                      </button>{" "}
                      to access more leads.
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <FiMapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location (e.g., 'Marrakech, Morocco')"
                    className="w-full pl-12 pr-6 py-3 bg-black/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-white placeholder-gray-400 font-sans"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`flex items-center justify-center gap-3 px-8 py-4 rounded-lg font-medium transition-all duration-300 ${
                  isLoading
                    ? "bg-gray-700 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30"
                } text-white font-sans`}
              >
                {isLoading ? (
                  <>
                    <FiLoader className="animate-spin text-xl" />
                    Processing...
                  </>
                ) : (
                  <>
                    <FiSearch className="text-xl" />
                    Find Leads
                  </>
                )}
              </button>
            </form>

            {/* Status Message */}
            {status.message && (
              <div
                className={`mt-6 flex items-center gap-3 p-4 rounded-lg ${
                  statusColors[status.type]
                } border border-white/10`}
              >
                {status.type === "loading" && (
                  <FiLoader className="animate-spin text-xl" />
                )}
                {status.type === "success" && (
                  <FiCheckCircle className="text-xl" />
                )}
                {status.type === "error" && (
                  <FiAlertCircle className="text-xl" />
                )}
                <span className="font-sans">{status.message}</span>
              </div>
            )}

            {/* Results Table */}
            {showTable && (
              <div className="mt-8 bg-black/30 rounded-lg border border-white/10 overflow-hidden">
                <div className="flex justify-between items-center p-4 bg-white/5">
                  <h3 className="text-lg font-semibold">
                    Found {leads.length} leads
                  </h3>
                  <button
                    onClick={exportToCSV}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-sm"
                  >
                    <FiDownload /> Export to CSV
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-white/10">
                      <tr>
                        <th className="p-3 text-left">Business</th>
                        <th className="p-3 text-left">Address</th>
                        <th className="p-3 text-left">Phone</th>
                        <th className="p-3 text-left">Website</th>
                        <th className="p-3 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead, index) => (
                        <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                          <td className="p-3">{lead.name}</td>
                          <td className="p-3">{lead.address}</td>
                          <td className="p-3">{lead.phone}</td>
                          <td className="p-3">
                            {lead.website && (
                              <a 
                                href={lead.website} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:underline"
                              >
                                Visit
                              </a>
                            )}
                          </td>
                          <td className="p-3">
                            <a 
                              href={lead.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-400 hover:underline flex items-center gap-1"
                            >
                              <FiExternalLink size={14} /> View
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          

          {/* Features Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-white font-serif">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-white/10 hover:border-white/20">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold mb-6 text-xl font-sans">
                  1
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white font-serif">
                  Select Your Criteria
                </h3>
                <p className="text-gray-300 font-sans">
                  Choose business type, location, and number of leads needed
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-white/10 hover:border-white/20">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold mb-6 text-xl font-sans">
                  2
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white font-serif">
                  AI-Powered Search
                </h3>
                <p className="text-gray-300 font-sans">
                  Our system finds and verifies business leads automatically
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-white/10 hover:border-white/20">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold mb-6 text-xl font-sans">
                  3
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white font-serif">
                  Export & Connect
                </h3>
                <p className="text-gray-300 font-sans">
                  Get detailed contact information ready for your CRM or
                  outreach
                </p>
              </div>
            </div>
          </div>
         
          
        </main>
      </div>
    </div>
  );
}

export default Hero;