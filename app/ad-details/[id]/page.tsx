'use client'
import { useParams } from 'next/navigation'
import Navbar from '../../components/Dashboard/Navbar'
import TopPicks from '../../components/Dashboard/Toppicks'
import Footer from '../../components/Dashboard/Footer'
import { useEffect, useState } from 'react'
import defaultAds from '../../data/defaultAds'

type Ad = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  category: string;
  image: string;
};

export default function AdDetailsPage() {
  const params = useParams()
  const id = params?.id as string
  const [ad, setAd] = useState<Ad | null>(null)
  const [loading, setLoading] = useState(true)
  const [sellerInfo, setSellerInfo] = useState({
    name: '',
    postedDate: ''
  })
  
  // State for report modal
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportReason, setReportReason] = useState("")

  useEffect(() => {
    const fetchAd = () => {
      try {
        // 1. Check localStorage first (if you have user-submitted ads)
        const storedAds = JSON.parse(localStorage.getItem("ads") || "[]");
        
        // 2. Combine with default ads
        const allAds = [...storedAds, ...defaultAds];
        
        // 3. Find the ad with matching ID
        const foundAd = allAds.find(ad => ad.id === id);
        
        if (foundAd) {
          setAd(foundAd);
          // Generate random seller info (or use actual data if available)
          setSellerInfo({
            name: `Seller ${Math.floor(Math.random() * 1000)}`,
            postedDate: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toDateString()
          });
        } else {
          console.error('Ad not found with ID:', id);
          setAd(null);
        }
      } catch (error) {
        console.error('Error loading ad:', error);
        setAd(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAd();
  }, [id])

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  if (!ad) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex justify-center items-center h-[50vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Ad Not Found</h1>
            <p className="text-gray-600">The ad youre looking for doesnt exist or may have been removed.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Handler for report submission
  const handleReportSubmit = () => {
    if (reportReason.trim() === "") {
      alert("Please provide a reason for your report.");
      return;
    }
    // In a real app, youd send this report to your server or store it
    alert("Your report has been submitted. Thank you.");
    setShowReportModal(false);
    setReportReason("");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Title and Price Section */}
        <div className="mb-6 p-4 bg-white rounded-lg border border-gray-300 shadow-md">
          <h1 className="text-3xl font-bold text-gray-900">{ad.title}</h1>
          <p className="text-2xl font-bold text-teal-800 mt-2">PKR {ad.price}</p>
          <p className="text-gray-700 mt-1">{ad.location}</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Column */}
          <div className="md:w-2/3 space-y-6">
            {/* Product Image */}
            <div className="bg-white rounded-lg overflow-hidden border border-gray-300 shadow-md">
              <img 
                src={ad.image} 
                alt={ad.title}
                className="w-full h-96 object-contain p-4"
              />
            </div>

            {/* Product Details */}
            <div className="bg-white p-6 rounded-lg border border-gray-300 shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 border-b border-gray-300 pb-2">Details</h2>
              <div className="grid grid-cols-2 gap-4 text-gray-800">
                <div className="flex flex-col">
                  <span className="font-bold">Category:</span>
                  <span>{ad.category}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold">Posted Date:</span>
                  <span>{sellerInfo.postedDate}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold">Location:</span>
                  <span>{ad.location}</span>
                </div>
              </div>
            </div>

            {/* Description Section with Separate Report Option */}
            <div className="bg-white p-6 rounded-lg border border-gray-300 shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 border-b border-gray-300 pb-2">Description</h2>
              <p className="text-gray-800">{ad.description}</p>
              
              {/* Report Section separated from description */}
              <div className="mt-6 border-t border-gray-300 pt-4">
                <p className="text-sm text-gray-600 mb-2">
                  If you believe this ad is fraudulent, misleading, or violates our guidelines, please report it.
                </p>
                <button 
                  onClick={() => setShowReportModal(true)}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                >
                  Report Ad
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Seller Info */}
          <div className="md:w-1/3">
            <div className="bg-white p-6 rounded-lg border border-gray-300 shadow-md sticky top-4">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 border-b border-gray-300 pb-2">Seller Details</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-lg">{sellerInfo.name}</p>
                  <p className="text-gray-700">{ad.location}</p>
                </div>

                {/* Additional Seller Details */}
                <div className="pt-4 border-t border-gray-300">
                  <div className="mb-2">
                    <span className="font-bold">Rating: </span>
                    <span>4.5 / 5</span>
                  </div>
                  <div className="mb-2">
                    <span className="font-bold">Member Since: </span>
                    <span>Jan 2024</span>
                  </div>
                  <div className="mb-2">
                    <span className="font-bold text-green-600">Verified Seller</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col space-y-2 mt-4">
                  <a href={`/chat?seller=${encodeURIComponent(sellerInfo.name)}`}>
                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                      Chat with Seller
                    </button>
                  </a>
                  <a href={`/user-profile?seller=${encodeURIComponent(sellerInfo.name)}`}>
                    <button className="w-full px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition-colors">
                      View Profile
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 cursor-pointer" 
          onClick={() => setShowReportModal(false)}
        >
          <div 
            className="relative bg-white p-6 rounded shadow-lg w-96" 
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Report this Ad</h2>
            <textarea 
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mb-4"
              rows={4} 
              placeholder="Please describe why you think this ad is scam or inappropriate"
            />
            <div className="flex justify-end space-x-4">
              <button 
                onClick={() => { setShowReportModal(false); setReportReason(""); }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button 
                onClick={handleReportSubmit}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

      <TopPicks />
      <Footer />
    </div>
  )
}
