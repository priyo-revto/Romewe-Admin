// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const BuddyRegistration = () => {
//   const [verifications, setVerifications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedVerification, setSelectedVerification] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [filter, setFilter] = useState('all');

//   // Fetch all verifications
//   useEffect(() => {
//     fetchVerifications();
//   }, [filter]);

//   const fetchVerifications = async () => {
//     try {
//       setLoading(true);
//       const statusParam = filter !== 'all' ? `?status=${filter}` : '';
//       const response = await axios.get(`http://98.83.37.88:8082/api/verification/get${statusParam}`);
//       setVerifications(response.data.data);
//     } catch (error) {
//       console.error('Error fetching verifications:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Update verification status
//   const updateVerificationStatus = async (id, status, rejectionReason = '') => {
//     try {
//       setActionLoading(true);
//       await axios.patch(`http://98.83.37.88:8082/api/verifications/${id}/status`, {
//         status,
//         rejectionReason
//       });

//       // Refresh data
//       await fetchVerifications();
//       setIsModalOpen(false);
//       setSelectedVerification(null);
//       alert(`Verification ${status} successfully!`);
//     } catch (error) {
//       console.error('Error updating status:', error);
//       alert('Failed to update verification status');
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   // Get status badge color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'approved':
//         return 'bg-green-100 text-green-800 border-green-200';
//       case 'rejected':
//         return 'bg-red-100 text-red-800 border-red-200';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800 border-yellow-200';
//       default:
//         return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   // Format date
//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading verifications...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Buddy Verification Dashboard
//           </h1>
//           <p className="text-gray-600">
//             Review and verify buddy registration applications
//           </p>
//         </div>

//         {/* Filter Tabs */}
//         <div className="mb-6 border-b border-gray-200">
//           <nav className="flex space-x-8">
//             {['all', 'pending', 'approved', 'rejected'].map((status) => (
//               <button
//                 key={status}
//                 onClick={() => setFilter(status)}
//                 className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
//                   filter === status
//                     ? 'border-blue-500 text-blue-600'
//                     : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                 }`}
//               >
//                 {status.charAt(0).toUpperCase() + status.slice(1)}
//                 <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
//                   {status === 'all'
//                     ? verifications.length
//                     : verifications.filter(v => v.status === status).length
//                   }
//                 </span>
//               </button>
//             ))}
//           </nav>
//         </div>

//         {/* Verifications Grid */}
//         {verifications.length === 0 ? (
//           <div className="text-center py-12 bg-white rounded-lg shadow">
//             <svg
//               className="mx-auto h-12 w-12 text-gray-400"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//               />
//             </svg>
//             <h3 className="mt-2 text-sm font-medium text-gray-900">No verifications found</h3>
//             <p className="mt-1 text-sm text-gray-500">
//               No verification requests to display.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {verifications.map((verification) => (
//               <div
//                 key={verification._id}
//                 className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden"
//               >
//                 {/* Card Header */}
//                 <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
//                   <div className="flex justify-between items-start">
//                     <div className="text-white">
//                       <h3 className="text-xl font-bold">
//                         {verification.profile?.fullName || 'No Name'}
//                       </h3>
//                       <p className="text-blue-100 text-sm mt-1">
//                         {verification.buddy?.email}
//                       </p>
//                     </div>
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
//                         verification.status
//                       )}`}
//                     >
//                       {verification.status.toUpperCase()}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Card Body */}
//                 <div className="p-6">
//                   {/* Profile Info */}
//                   <div className="mb-4">
//                     <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
//                       <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                       </svg>
//                       Personal Information
//                     </h4>
//                     <div className="grid grid-cols-2 gap-3 text-sm">
//                       <div>
//                         <span className="text-gray-500">National ID:</span>
//                         <p className="font-medium text-gray-900">{verification.nationalId}</p>
//                       </div>
//                       <div>
//                         <span className="text-gray-500">Phone:</span>
//                         <p className="font-medium text-gray-900">
//                           {verification.profile?.phone || 'N/A'}
//                         </p>
//                       </div>
//                       <div>
//                         <span className="text-gray-500">Gender:</span>
//                         <p className="font-medium text-gray-900 capitalize">
//                           {verification.profile?.gender || 'N/A'}
//                         </p>
//                       </div>
//                       <div>
//                         <span className="text-gray-500">Experience:</span>
//                         <p className="font-medium text-gray-900">
//                           {verification.profile?.experience || 'N/A'}
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Services */}
//                   {verification.profile?.services?.length > 0 && (
//                     <div className="mb-4">
//                       <h4 className="text-sm font-semibold text-gray-700 mb-2">Services</h4>
//                       <div className="flex flex-wrap gap-2">
//                         {verification.profile.services.map((service, index) => (
//                           <span
//                             key={index}
//                             className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
//                           >
//                             {service}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* Documents */}
//                   <div className="mb-4">
//                     <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
//                       <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                       </svg>
//                       Documents
//                     </h4>
//                     <div className="space-y-2">
//                       {verification.nationalIdDocument?.url && (
//                         <a
//                           href={verification.nationalIdDocument.url}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                         >
//                           <span className="text-sm font-medium text-gray-700">
//                             📄 National ID Document ({verification.nationalIdDocument.fileType.toUpperCase()})
//                           </span>
//                           <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                           </svg>
//                         </a>
//                       )}
//                       {verification.certificate?.url && (
//                         <a
//                           href={verification.certificate.url}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                         >
//                           <span className="text-sm font-medium text-gray-700">
//                             📜 Certificate ({verification.certificate.fileType.toUpperCase()})
//                           </span>
//                           <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                           </svg>
//                         </a>
//                       )}
//                       {verification.introVideo?.url && (
//                         <a
//                           href={verification.introVideo.url}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                         >
//                           <span className="text-sm font-medium text-gray-700">
//                             🎥 Intro Video
//                           </span>
//                           <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                           </svg>
//                         </a>
//                       )}
//                     </div>
//                   </div>

//                   {/* Timestamps */}
//                   <div className="text-xs text-gray-500 mb-4">
//                     <p>Submitted: {formatDate(verification.createdAt)}</p>
//                     {verification.verifiedAt && (
//                       <p>Verified: {formatDate(verification.verifiedAt)}</p>
//                     )}
//                   </div>

//                   {/* Action Buttons */}
//                   {verification.status === 'pending' && (
//                     <div className="flex gap-3">
//                       <button
//                         onClick={() => updateVerificationStatus(verification._id, 'approved')}
//                         disabled={actionLoading}
//                         className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
//                       >
//                         <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                         </svg>
//                         Approve
//                       </button>
//                       <button
//                         onClick={() => {
//                           setSelectedVerification(verification);
//                           setIsModalOpen(true);
//                         }}
//                         disabled={actionLoading}
//                         className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
//                       >
//                         <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                         </svg>
//                         Reject
//                       </button>
//                     </div>
//                   )}

//                   {verification.status === 'rejected' && verification.rejectionReason && (
//                     <div className="bg-red-50 border border-red-200 rounded-lg p-3">
//                       <p className="text-sm font-semibold text-red-800 mb-1">Rejection Reason:</p>
//                       <p className="text-sm text-red-700">{verification.rejectionReason}</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Rejection Modal */}
//         {isModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-lg max-w-md w-full p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">
//                 Reject Verification
//               </h3>
//               <p className="text-sm text-gray-600 mb-4">
//                 Please provide a reason for rejecting this verification:
//               </p>
//               <textarea
//                 id="rejectionReason"
//                 rows="4"
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                 placeholder="Enter rejection reason..."
//               />
//               <div className="flex gap-3 mt-6">
//                 <button
//                   onClick={() => setIsModalOpen(false)}
//                   className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={() => {
//                     const reason = document.getElementById('rejectionReason').value;
//                     if (!reason.trim()) {
//                       alert('Please provide a rejection reason');
//                       return;
//                     }
//                     updateVerificationStatus(selectedVerification._id, 'rejected', reason);
//                   }}
//                   disabled={actionLoading}
//                   className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
//                 >
//                   {actionLoading ? 'Rejecting...' : 'Confirm Reject'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BuddyRegistration;

import React, { useState, useEffect } from "react";
import axios from "axios";

const BuddyRegistration = () => {
  const [verifications, setVerifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVerification, setSelectedVerification] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);

  // Fetch verifications
  useEffect(() => {
    fetchVerifications();
  }, [filter, currentPage]);

  const fetchVerifications = async () => {
    try {
      setLoading(true);
      const statusParam = filter !== "all" ? `status=${filter}&` : "";
      const response = await axios.get(
        `http://98.83.37.88:4003/api/verification/get?${statusParam}page=${currentPage}&limit=10`
      );
      setVerifications(response.data.data);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching verifications:", error);
    } finally {
      setLoading(false);
    }
  };

  // Update verification status
  const updateVerificationStatus = async (id, status, rejectionReason = "") => {
    try {
      setActionLoading(true);
      await axios.patch(
        `http://98.83.37.88:4003/api/verification/${id}/status`,
        {
          status,
          rejectionReason,
        }
      );

      await fetchVerifications();
      alert(`Verification ${status} successfully!`);
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update verification status");
    } finally {
      setActionLoading(false);
    }
  };

  // Get status badge
  const getStatusBadge = (status) => {
    const styles = {
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
      pending: "bg-yellow-100 text-yellow-800",
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${
          styles[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        {status.toUpperCase()}
      </span>
    );
  };

  // Open detail modal
  const openDetailModal = (verification) => {
    setSelectedVerification(verification);
    setIsModalOpen(true);
  };

  // Image viewer modal
  const ImageViewer = ({ imageUrl, onClose }) => {
    if (!imageUrl) return null;

    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-[60]"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <img
          src={imageUrl}
          alt="Full view"
          className="max-w-full max-h-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    );
  };

  if (loading && verifications.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading verifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Buddy Verification Management
          </h1>
          <p className="text-gray-600">
            Review and manage buddy registration applications
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["all", "pending", "approved", "rejected"].map((status) => (
            <button
              key={status}
              onClick={() => {
                setFilter(status);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mobile No
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verified
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {verifications.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                        />
                      </svg>
                      <p className="mt-2">No verifications found</p>
                    </td>
                  </tr>
                ) : (
                  verifications.map((verification) => (
                    <tr key={verification._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            {verification.profile?.photo?.url ? (
                              <img
                                src={verification.profile.photo.url}
                                alt={verification.profile?.fullName}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-blue-600 font-semibold text-sm">
                                  {verification.profile?.fullName
                                    ?.charAt(0)
                                    .toUpperCase() || "N"}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {verification.profile?.fullName || "N/A"}
                            </div>
                            <div className="text-sm text-gray-500">
                              ID: {verification.nationalId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {verification.profile?.phone || "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {verification.buddy?.email || "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(verification.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {verification.buddy?.isVerified ? (
                          <span className="flex items-center text-green-600">
                            <svg
                              className="w-5 h-5 mr-1"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            Yes
                          </span>
                        ) : (
                          <span className="flex items-center text-gray-400">
                            <svg
                              className="w-5 h-5 mr-1"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                            No
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => openDetailModal(verification)}
                          className="text-blue-600 hover:text-blue-900 font-semibold"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Page <span className="font-medium">{currentPage}</span> of{" "}
                    <span className="font-medium">{totalPages}</span>
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = index + 1;
                      } else if (currentPage <= 3) {
                        pageNum = index + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + index;
                      } else {
                        pageNum = currentPage - 2 + index;
                      }

                      return (
                        <button
                          key={index}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                            currentPage === pageNum
                              ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                              : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Detail Modal */}
        {isModalOpen && selectedVerification && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 flex justify-between items-center z-10">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {selectedVerification.profile?.fullName || "N/A"}
                  </h2>
                  <p className="text-blue-100 text-sm">
                    {selectedVerification.buddy?.email}
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-white hover:text-gray-200"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {/* Profile Photos Section */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Profile Photos
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Profile Photo */}
                    {selectedVerification.profile?.photo?.url && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Profile Photo
                        </p>
                        <img
                          src={selectedVerification.profile.photo.url}
                          alt="Profile"
                          className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() =>
                            setSelectedImage(
                              selectedVerification.profile.photo.url
                            )
                          }
                        />
                      </div>
                    )}

                    {/* Selfie Photo */}
                    {selectedVerification.profile?.selfiePhoto?.url && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Selfie Photo
                          {selectedVerification.profile.selfiePhoto
                            .verified && (
                            <span className="ml-2 text-green-600 text-xs">
                              ✓ Verified
                            </span>
                          )}
                        </p>
                        <img
                          src={selectedVerification.profile.selfiePhoto.url}
                          alt="Selfie"
                          className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() =>
                            setSelectedImage(
                              selectedVerification.profile.selfiePhoto.url
                            )
                          }
                        />
                      </div>
                    )}
                  </div>

                  {/* Cover Photos */}
                  {selectedVerification.profile?.coverPhotos?.length > 0 && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-3">
                        Cover Photos (
                        {selectedVerification.profile.coverPhotos.length})
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {selectedVerification.profile.coverPhotos.map(
                          (cover, index) => (
                            <div
                              key={cover._id || index}
                              className="relative group"
                            >
                              <img
                                src={cover.url}
                                alt={`Cover ${index + 1}`}
                                className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                                onClick={() => setSelectedImage(cover.url)}
                              />
                              {cover.caption && (
                                <p className="text-xs text-gray-600 mt-1 truncate">
                                  {cover.caption}
                                </p>
                              )}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Personal Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-500">Full Name</p>
                      <p className="font-medium text-gray-900">
                        {selectedVerification.profile?.fullName || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium text-gray-900">
                        {selectedVerification.buddy?.email || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium text-gray-900">
                        {selectedVerification.profile?.phone || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">National ID</p>
                      <p className="font-medium text-gray-900">
                        {selectedVerification.nationalId}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Gender</p>
                      <p className="font-medium text-gray-900 capitalize">
                        {selectedVerification.profile?.gender || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Experience</p>
                      <p className="font-medium text-gray-900">
                        {selectedVerification.profile?.experience || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Profile Details
                  </h3>
                  <div className="space-y-3">
                    {selectedVerification.profile?.bio && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Bio</p>
                        <p className="text-gray-900">
                          {selectedVerification.profile.bio}
                        </p>
                      </div>
                    )}
                    {selectedVerification.profile?.cities?.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Cities</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedVerification.profile.cities.map(
                            (city, index) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                              >
                                {city}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}
                    {selectedVerification.profile?.services?.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Services</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedVerification.profile.services.map(
                            (service, index) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                              >
                                {service}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Documents */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Verification Documents
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedVerification.nationalIdDocument?.url && (
                      <a
                        href={selectedVerification.nationalIdDocument.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-center"
                      >
                        <svg
                          className="w-12 h-12 mx-auto text-blue-500 mb-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                        <p className="text-sm font-medium text-gray-900">
                          National ID
                        </p>
                        <p className="text-xs text-gray-500">
                          {selectedVerification.nationalIdDocument.fileType.toUpperCase()}
                        </p>
                      </a>
                    )}
                    {selectedVerification.certificate?.url && (
                      <a
                        href={selectedVerification.certificate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-center"
                      >
                        <svg
                          className="w-12 h-12 mx-auto text-green-500 mb-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                          />
                        </svg>
                        <p className="text-sm font-medium text-gray-900">
                          Certificate
                        </p>
                        <p className="text-xs text-gray-500">
                          {selectedVerification.certificate.fileType.toUpperCase()}
                        </p>
                      </a>
                    )}
                    {selectedVerification.introVideo?.url && (
                      <a
                        href={selectedVerification.introVideo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-center"
                      >
                        <svg
                          className="w-12 h-12 mx-auto text-purple-500 mb-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <p className="text-sm font-medium text-gray-900">
                          Intro Video
                        </p>
                        <p className="text-xs text-gray-500">MP4</p>
                      </a>
                    )}
                  </div>
                </div>

                {/* Status Section */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Verification Status
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-gray-700">Current Status:</span>
                      {getStatusBadge(selectedVerification.status)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Account Verified:</span>
                      <span
                        className={
                          selectedVerification.buddy?.isVerified
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                        }
                      >
                        {selectedVerification.buddy?.isVerified ? "Yes" : "No"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                {selectedVerification.status === "pending" && (
                  <div className="flex gap-3 sticky bottom-0 bg-white pt-4 border-t">
                    <button
                      onClick={() => {
                        updateVerificationStatus(
                          selectedVerification._id,
                          "approved"
                        );
                        setIsModalOpen(false);
                      }}
                      disabled={actionLoading}
                      className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                    >
                      ✓ Approve Verification
                    </button>
                    <button
                      onClick={() => {
                        const reason = prompt("Enter rejection reason:");
                        if (reason) {
                          updateVerificationStatus(
                            selectedVerification._id,
                            "rejected",
                            reason
                          );
                          setIsModalOpen(false);
                        }
                      }}
                      disabled={actionLoading}
                      className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                    >
                      ✗ Reject Verification
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Image Viewer Modal */}
        {selectedImage && (
          <ImageViewer
            imageUrl={selectedImage}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </div>
    </div>
  );
};

export default BuddyRegistration;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const BuddyRegistration = () => {
//   const [verifications, setVerifications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedVerification, setSelectedVerification] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [filter, setFilter] = useState('all');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [selectedImage, setSelectedImage] = useState(null);

//   // New state for analytics
//   const [analytics, setAnalytics] = useState({
//     totalRegistered: 0,
//     profileCompleted: 0,
//     verificationSubmitted: 0,
//     approved: 0,
//     rejected: 0,
//     pending: 0
//   });
//   const [analyticsLoading, setAnalyticsLoading] = useState(false);

//   // Fetch verifications and analytics
//   useEffect(() => {
//     fetchVerifications();
//     fetchAnalytics();
//   }, [filter, currentPage]);

//   const fetchVerifications = async () => {
//     try {
//       setLoading(true);
//       const statusParam = filter !== 'all' ? `status=${filter}&` : '';
//       const response = await axios.get(
//         `http://98.83.37.88:4003/api/verification/get?${statusParam}page=${currentPage}&limit=10`
//       );
//       setVerifications(response.data.data);
//       setTotalPages(response.data.totalPages);
//     } catch (error) {
//       console.error('Error fetching verifications:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch analytics data
//   const fetchAnalytics = async () => {
//     try {
//       setAnalyticsLoading(true);
//       const response = await axios.get('http://98.83.37.88:4003/api/verification/analytics');
//       setAnalytics(response.data);
//     } catch (error) {
//       console.error('Error fetching analytics:', error);
//       // Fallback analytics from verifications data
//       calculateAnalyticsFromVerifications();
//     } finally {
//       setAnalyticsLoading(false);
//     }
//   };

//   // Fallback function to calculate analytics from existing verifications data
//   const calculateAnalyticsFromVerifications = () => {
//     if (verifications.length === 0) return;

//     const stats = {
//       totalRegistered: 0,
//       profileCompleted: 0,
//       verificationSubmitted: verifications.length,
//       approved: verifications.filter(v => v.status === 'approved').length,
//       rejected: verifications.filter(v => v.status === 'rejected').length,
//       pending: verifications.filter(v => v.status === 'pending').length
//     };

//     // Estimate profile completion based on available data
//     const profileCompletedCount = verifications.filter(v =>
//       v.profile?.fullName &&
//       v.profile?.phone &&
//       v.profile?.gender
//     ).length;

//     setAnalytics(prev => ({
//       ...prev,
//       ...stats,
//       profileCompleted: profileCompletedCount
//     }));
//   };

//   // Update verification status
//   const updateVerificationStatus = async (id, status, rejectionReason = '') => {
//     try {
//       setActionLoading(true);
//       await axios.patch(`http://98.83.37.88:4003/api/verification/${id}/status`, {
//         status,
//         rejectionReason
//       });

//       await fetchVerifications();
//       await fetchAnalytics(); // Refresh analytics after status change
//       alert(`Verification ${status} successfully!`);
//     } catch (error) {
//       console.error('Error updating status:', error);
//       alert('Failed to update verification status');
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   // Analytics Card Component
//   const AnalyticsCard = ({ title, count, percentage, color, icon }) => (
//     <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
//           <p className="text-3xl font-bold text-gray-900">{count}</p>
//           {percentage !== undefined && (
//             <p className={`text-sm font-medium ${color} mt-1`}>
//               {percentage}% of total
//             </p>
//           )}
//         </div>
//         <div className={`p-3 rounded-full ${color.replace('text', 'bg').replace('-600', '-100')}`}>
//           {icon}
//         </div>
//       </div>
//     </div>
//   );

//   // Progress Bar Component
//   const ProgressBar = ({ stages }) => (
//     <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//       <h3 className="text-lg font-semibold text-gray-900 mb-4">User Registration Journey</h3>
//       <div className="space-y-4">
//         {stages.map((stage, index) => (
//           <div key={stage.label} className="flex items-center justify-between">
//             <div className="flex items-center space-x-3 flex-1">
//               <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
//                 stage.completed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
//               }`}>
//                 {index + 1}
//               </div>
//               <span className="text-sm font-medium text-gray-700">{stage.label}</span>
//             </div>
//             <div className="w-48 bg-gray-200 rounded-full h-2.5">
//               <div
//                 className={`h-2.5 rounded-full ${stage.color}`}
//                 style={{ width: `${stage.percentage}%` }}
//               ></div>
//             </div>
//             <span className="text-sm font-semibold text-gray-900 w-16 text-right">
//               {stage.percentage}%
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   // Calculate percentages for analytics
//   const totalUsers = analytics.totalRegistered || 1; // Avoid division by zero
//   const registrationStages = [
//     {
//       label: 'Account Registered',
//       count: analytics.totalRegistered,
//       percentage: Math.round((analytics.totalRegistered / totalUsers) * 100),
//       completed: true,
//       color: 'bg-blue-600'
//     },
//     {
//       label: 'Profile Completed',
//       count: analytics.profileCompleted,
//       percentage: Math.round((analytics.profileCompleted / totalUsers) * 100),
//       completed: analytics.profileCompleted > 0,
//       color: 'bg-purple-600'
//     },
//     {
//       label: 'Verification Submitted',
//       count: analytics.verificationSubmitted,
//       percentage: Math.round((analytics.verificationSubmitted / totalUsers) * 100),
//       completed: analytics.verificationSubmitted > 0,
//       color: 'bg-yellow-600'
//     },
//     {
//       label: 'Approved',
//       count: analytics.approved,
//       percentage: Math.round((analytics.approved / totalUsers) * 100),
//       completed: analytics.approved > 0,
//       color: 'bg-green-600'
//     }
//   ];

//   // Icons for analytics cards
//   const icons = {
//     registered: (
//       <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//       </svg>
//     ),
//     profile: (
//       <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//       </svg>
//     ),
//     verification: (
//       <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//       </svg>
//     ),
//     approved: (
//       <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     ),
//     rejected: (
//       <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     ),
//     pending: (
//       <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     )
//   };

//   // Rest of your existing functions (getStatusBadge, openDetailModal, ImageViewer) remain the same
//   const getStatusBadge = (status) => {
//     const styles = {
//       approved: 'bg-green-100 text-green-800',
//       rejected: 'bg-red-100 text-red-800',
//       pending: 'bg-yellow-100 text-yellow-800'
//     };
//     return (
//       <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
//         {status.toUpperCase()}
//       </span>
//     );
//   };

//   const openDetailModal = (verification) => {
//     setSelectedVerification(verification);
//     setIsModalOpen(true);
//   };

//   const ImageViewer = ({ imageUrl, onClose }) => {
//     if (!imageUrl) return null;

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-[60]" onClick={onClose}>
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
//         >
//           <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         </button>
//         <img
//           src={imageUrl}
//           alt="Full view"
//           className="max-w-full max-h-full object-contain"
//           onClick={(e) => e.stopPropagation()}
//         />
//       </div>
//     );
//   };

//   if (loading && verifications.length === 0) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading verifications...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Buddy Verification Management
//           </h1>
//           <p className="text-gray-600">
//             Review and manage buddy registration applications
//           </p>
//         </div>

//         {/* Analytics Dashboard */}
//         <div className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Registration Analytics</h2>

//           {analyticsLoading ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
//               {[...Array(4)].map((_, index) => (
//                 <div key={index} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
//                   <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//                   <div className="h-8 bg-gray-200 rounded w-1/2"></div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <>
//               {/* Analytics Cards */}
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
//                 <AnalyticsCard
//                   title="Total Registered"
//                   count={analytics.totalRegistered}
//                   percentage={100}
//                   color="text-blue-600"
//                   icon={icons.registered}
//                 />
//                 <AnalyticsCard
//                   title="Profile Completed"
//                   count={analytics.profileCompleted}
//                   percentage={Math.round((analytics.profileCompleted / totalUsers) * 100)}
//                   color="text-purple-600"
//                   icon={icons.profile}
//                 />
//                 <AnalyticsCard
//                   title="Verification Submitted"
//                   count={analytics.verificationSubmitted}
//                   percentage={Math.round((analytics.verificationSubmitted / totalUsers) * 100)}
//                   color="text-yellow-600"
//                   icon={icons.verification}
//                 />
//                 <AnalyticsCard
//                   title="Approved Buddies"
//                   count={analytics.approved}
//                   percentage={Math.round((analytics.approved / totalUsers) * 100)}
//                   color="text-green-600"
//                   icon={icons.approved}
//                 />
//               </div>

//               {/* Status Distribution and Progress Bar */}
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 {/* Status Distribution */}
//                 <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//                   <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Status</h3>
//                   <div className="space-y-3">
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-2">
//                         <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                         <span className="text-sm font-medium text-gray-700">Approved</span>
//                       </div>
//                       <span className="text-sm font-semibold text-gray-900">{analytics.approved}</span>
//                     </div>
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-2">
//                         <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//                         <span className="text-sm font-medium text-gray-700">Rejected</span>
//                       </div>
//                       <span className="text-sm font-semibold text-gray-900">{analytics.rejected}</span>
//                     </div>
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-2">
//                         <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//                         <span className="text-sm font-medium text-gray-700">Pending</span>
//                       </div>
//                       <span className="text-sm font-semibold text-gray-900">{analytics.pending}</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Progress Bar */}
//                 <ProgressBar stages={registrationStages} />
//               </div>
//             </>
//           )}
//         </div>

//         {/* Rest of your existing code (Filter Tabs, Table, Pagination, Modals) remains exactly the same */}
//         {/* Filter Tabs */}
//         <div className="mb-6 flex flex-wrap gap-2">
//           {['all', 'pending', 'approved', 'rejected'].map((status) => (
//             <button
//               key={status}
//               onClick={() => {
//                 setFilter(status);
//                 setCurrentPage(1);
//               }}
//               className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
//                 filter === status
//                   ? 'bg-blue-600 text-white'
//                   : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
//               }`}
//             >
//               {status.charAt(0).toUpperCase() + status.slice(1)}
//             </button>
//           ))}
//         </div>

//         {/* Your existing table and other components continue here... */}
//         {/* Table */}
//         <div className="bg-white rounded-lg shadow overflow-hidden">
//           {/* ... your existing table code ... */}
//         </div>

//         {/* Detail Modal */}
//         {isModalOpen && selectedVerification && (
//           // ... your existing modal code ...
//         )}

//         {/* Image Viewer Modal */}
//         {selectedImage && (
//           <ImageViewer
//             imageUrl={selectedImage}
//             onClose={() => setSelectedImage(null)}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default BuddyRegistration;

// Add this to your verification controller
// export const getVerificationAnalytics = async (req, res) => {
//   try {
//     // Get total registered buddies
//     const totalRegistered = await Buddy.countDocuments();

//     // Get buddies with completed profiles (assuming profile exists and has required fields)
//     const profileCompleted = await Buddy.countDocuments({
//       isProfileSetup: true,
//       'profile': { $exists: true, $ne: null }
//     });

//     // Get verification statistics
//     const verificationStats = await Verification.aggregate([
//       {
//         $group: {
//           _id: null,
//           total: { $sum: 1 },
//           approved: { $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] } },
//           rejected: { $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] } },
//           pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } }
//         }
//       }
//     ]);

//     const stats = verificationStats[0] || { total: 0, approved: 0, rejected: 0, pending: 0 };

//     res.json({
//       totalRegistered,
//       profileCompleted,
//       verificationSubmitted: stats.total,
//       approved: stats.approved,
//       rejected: stats.rejected,
//       pending: stats.pending
//     });

//   } catch (error) {
//     console.error('Error fetching analytics:', error);
//     res.status(500).json({ error: 'Failed to fetch analytics' });
//   }
// };

// Add this to your verification routes
// router.get('/analytics', getVerificationAnalytics);
