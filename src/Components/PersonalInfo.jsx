import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Bell,
  Share2,
  Mail,
  Phone,
  BadgeCheck,
  Pencil,
  FileCheck,
  ShieldCheck,
  Award,
} from "lucide-react";

const ratingBreakdown = [
  { stars: 5, percent: 78 },
  { stars: 4, percent: 18 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
];

const Stars = ({ rating = 5 }) => (
  <div className="flex gap-[2px]">
    {[1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`text-xs ${
          star <= rating ? "text-amber-500" : "text-slate-300"
        }`}
      >
        ★
      </span>
    ))}
  </div>
);

function SectionHeader({ title, onEdit }) {
  return (
    <div className="flex items-center justify-between w-full">
      <h2 className="text-[16px] leading-[19px] font-bold text-slate-900">
        {title}
      </h2>

      {onEdit && (
        <button
          onClick={onEdit}
          className="text-[14px] leading-[17px] font-bold text-emerald-700"
        >
          Edit →
        </button>
      )}
    </div>
  );
}

function InfoRow({ icon: Icon, label, value, verified }) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
          <Icon size={17} className="text-gray-500" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs leading-[15px] text-gray-400">
            {label}
          </span>

          <span className="text-sm leading-[17px] text-gray-800">
            {value}
          </span>
        </div>
      </div>

      {verified && (
        <div className="flex items-center gap-1 px-3 py-2.5 rounded-full bg-emerald-100">
          <BadgeCheck size={13} className="text-green-700" />

          <span className="text-xs font-bold italic text-green-700">
            Verified
          </span>
        </div>
      )}
    </div>
  );
}

function PersonalInfo() {
  const navigate = useNavigate();
const { providerId } = useParams();
const isPublicView = Boolean(providerId);

  const [user, setUser] = useState(null);
  const [shareMessage, setShareMessage] = useState("");
const [copyingLink, setCopyingLink] = useState(false);
  const [providerProfile, setProviderProfile] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [totalReviews, setTotalReviews] = useState(0);
const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadingProviderProfile, setLoadingProviderProfile] =
    useState(true);
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);

    const handleShare = async () => {
  if (!user?.id) {
    setShareMessage("Profile is still loading. Please try again.");
    return;
  }

  const profileLink = `${window.location.origin}/provider/${user.id}`;

  try {
    setCopyingLink(true);

    await navigator.clipboard.writeText(profileLink);

    setShareMessage("Profile link copied successfully!");
  } catch (error) {
    console.error("Share link error:", error);
    setShareMessage("Unable to copy link. Please try again.");
  } finally {
    setCopyingLink(false);

    setTimeout(() => {
      setShareMessage("");
    }, 3000);
  }
};

  useEffect(() => {
  const fetchProfiles = async () => {
    try {
      // PUBLIC VIEW: Someone opened a provider's shared link.
      if (isPublicView) {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/users/public-provider/${providerId}`
        );

        const data = await response.json();

        if (!response.ok) {
          console.error(
            "Failed to fetch public provider profile:",
            data.message
          );
          setUser(null);
          setProviderProfile(null);
          setReviews([]);
          setTotalReviews(0);
          setAverageRating(0);
          return;
        }

        setUser(data.user);
        setProviderProfile(data.profile);
        setReviews(data.reviews ?? []);
        setTotalReviews(data.totalReviews ?? 0);
        setAverageRating(Number(data.averageRating) || 0);

        return;
      }

      // OWNER VIEW: Preserve the existing authenticated requests.
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/signin", { replace: true });
        return;
      }

      const [userResponse, providerResponse, feedbackResponse] =
        await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/api/users/profile`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          fetch(
            `${import.meta.env.VITE_API_URL}/api/users/provider-profile`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),

          fetch(
            `${import.meta.env.VITE_API_URL}/api/feedback/provider/summary`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),
        ]);

      const userData = await userResponse.json();
      const providerData = await providerResponse.json();
      const feedbackData = await feedbackResponse.json();

      if (feedbackResponse.ok) {
        setTotalReviews(feedbackData.totalReviews ?? 0);
        setAverageRating(Number(feedbackData.averageRating) || 0);
        setReviews(feedbackData.reviews ?? []);
      } else {
        console.error(
          "Failed to fetch reviews:",
          feedbackData.message
        );
      }

      if (userResponse.ok) {
        setUser(userData.user);
      } else {
        console.error(
          "Failed to fetch user profile:",
          userData.message
        );
      }

      if (providerResponse.ok) {
        setProviderProfile(providerData.profile);
      } else {
        console.error(
          "Failed to fetch provider profile:",
          providerData.message
        );
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
    } finally {
      setLoadingUser(false);
      setLoadingProviderProfile(false);
      setLoadingReviews(false);
    }
  };

  fetchProfiles();
}, [navigate, providerId, isPublicView]);


useEffect(() => {
  const refreshVerificationStatus = async () => {

if (isPublicView) return;

    // Don't make requests while the page is hidden.
    if (document.visibilityState !== "visible") return;

    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/profile`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) return;

      const data = await response.json();

      console.log("PROFILE VERIFICATION RESPONSE:", data);

      if (data.user) {
        setUser(data.user);
      }
    } catch (error) {
      console.error("Verification status refresh error:", error);
    }
  };

  // Check every 5 seconds.
  const interval = setInterval(refreshVerificationStatus, 5000);

  // Refresh immediately when the user returns to the page.
  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      refreshVerificationStatus();
    }
  };

  window.addEventListener("focus", refreshVerificationStatus);
  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    clearInterval(interval);
    window.removeEventListener("focus", refreshVerificationStatus);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}, [isPublicView]);


  return (
    <div className="h-screen w-full bg-gray-50 overflow-hidden">
      <div
        className="
          relative
          mx-auto
          h-[926px]
          w-full
          sm:w-[640px]
          md:w-[768px]
          lg:w-[1024px]
          xl:w-[1280px]
          2xl:w-[1536px]
          md:h-[1026px]
          lg:h-[1200px]
          xl:h-[1200px]
          2xl:h-[1200px]
          overflow-hidden
          rounded-[35px]
          bg-[#F9FAFB]
        "
      >
        {/* ================= ENTIRE PAGE SCROLL ================= */}
        <div
          className="
            absolute
            inset-0
            overflow-y-auto
            overflow-x-hidden
            scrollbar-hide
            pb-10
          "
        >
          {/* ================= HEADER ================= */}
          <section className="relative h-[458px] flex flex-col items-center">
            {/* Green profile background */}
            <div className="absolute top-0 left-0 w-full h-[318px] bg-[#008000]" />

            {/* Top buttons */}
            <div className="absolute top-4 right-6 flex items-center gap-4">
<button
  type="button"
  onClick={handleShare}
  disabled={copyingLink}
  className="w-11 h-11 rounded-full bg-white/40 flex items-center justify-center hover:bg-white/60 transition"
  title="Share profile"
>
  <Share2 size={20} className="text-white" />
</button>

{shareMessage && (
  <div className="absolute top-[68px] right-6 z-50 rounded-lg bg-white px-4 py-2 shadow-lg">
    <p className="text-xs font-medium text-green-700">
      {shareMessage}
    </p>
  </div>
)}

             
            </div>

            {/* Profile image */}
            <button
              type="button"
              onClick={() => navigate("/editprofile")}
              className="absolute top-[76px] h-[100px] w-[100px] overflow-hidden rounded-full border-[2.4px] border-dashed border-white"
            >
              <img
                src={user?.profileImage || "/profile.jpg"}
                alt={user?.fullName || "Profile"}
                className="h-full w-full object-cover"
              />
            </button>

            {/* Name */}
            <h1 className="absolute top-[176px] text-[24px] leading-[29px] font-bold text-white">
              {loadingUser
                ? "..."
                : user?.fullName || "Provider"}
            </h1>

            {!isPublicView && (
  <p className="absolute top-[210px] text-sm text-white">
    {loadingUser ? "..." : user?.email || ""}
  </p>
)}

            <p className="absolute top-[232px] text-xs font-medium text-white/90">
              {loadingUser
                ? "..."
                : user?.serviceCategory || "Service Provider"}
            </p>

            {/* Member + edit */}
            <div className="absolute top-[258px] flex items-center gap-4">
              <div className="px-2.5 py-[5px] rounded-full bg-white/20">
                <span className="text-xs text-white">
                  Member since{" "}
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          year: "numeric",
                        }
                      )
                    : "..."}
                </span>
              </div>

              <div
  onClick={!isPublicView ? () => navigate("/editprofile") : undefined}
  className={`absolute top-[76px] h-[100px] w-[100px] overflow-hidden rounded-full border-[2.4px] border-dashed border-white ${
    !isPublicView ? "cursor-pointer" : ""
  }`}
>
  <img
    src={user?.profileImage || "/profile.jpg"}
    alt={user?.fullName || "Profile"}
    className="h-full w-full object-cover"
  />
</div>
            </div>
          </section>

          {/* ================= CONTACT INFO ================= */}
          {!isPublicView && (
          <section className="mx-6 -mt-[14px] relative z-10 bg-white rounded-[24px] p-4">
            <div className="flex flex-col gap-3">
              <InfoRow
                icon={Mail}
                label="Email"
                value={
                  loadingUser
                    ? "..."
                    : user?.email || "Not provided"
                }
                verified={user?.role === "provider" && user?.isVerified === true}
              />

              <InfoRow
                icon={Phone}
                label="Phone"
                value={
                  loadingUser
                    ? "..."
                    : user?.phone || "Not provided"
                }
              />

              
            </div>
          </section>
)}
         
          
         
{/* ================= CERTIFICATIONS ================= */}
<section className="mx-6 mt-4 mb-10 bg-white rounded-[15px] p-4">
  <h3 className="text-sm font-bold text-slate-900">
    Certifications & Licenses
  </h3>

  <div className="mt-6 flex flex-col gap-3">
    {(providerProfile?.certifications || []).map(
      (certification, index) => (
        <div
          key={certification.publicId || index}
          className="flex items-center justify-between gap-3 p-4 bg-slate-50 rounded-lg"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 shrink-0 rounded-lg bg-blue-100 flex items-center justify-center">
              <Award size={17} className="text-[#008000]" />
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-sm font-bold text-slate-900 truncate">
                {certification.originalName}
              </span>

              {certification.resourceType === "image" ? (
  <a
    href={certification.url}
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src={certification.url}
      alt={certification.originalName}
      className="mt-2 w-32 h-24 object-cover rounded-lg border"
    />
  </a>
) : (
  <a
    href={certification.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-xs text-blue-500 hover:underline"
  >
    View PDF Certificate
  </a>
)}
            </div>
          </div>

          <span className="text-xs text-green-600 font-medium shrink-0">
            Uploaded
          </span>
        </div>
      )
    )}


{!isPublicView && (
    <label className="mt-2 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-green-200 rounded-lg cursor-pointer hover:bg-green-50 transition">
      <Award size={17} className="text-[#008000]" />

      <span className="text-sm font-semibold text-[#008000]">
        Update Certificate
      </span>

      <input
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            console.log("Selected certificate:", file);
          }
        }}
      />
    </label>

    )}
  </div>
</section>


          {/* ================= CUSTOMER REVIEWS ================= */}
          <section className="mx-6 mt-8 pb-170">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
               Customer Reviews{" "}
<span className="text-sm text-slate-500">
  ({loadingReviews ? "..." : totalReviews})
</span>
              </h2>
<p className="mt-1 text-sm text-slate-500">
  {averageRating.toFixed(1)} out of 5 · {totalReviews} reviews
</p>

            </div>

            
            {/* Reviews */}
            <div className="mt-4 space-y-2">
  {loadingReviews ? (
    <p className="py-4 text-center text-sm text-slate-400">
      Loading customer reviews...
    </p>
  ) : reviews.length === 0 ? (
    <p className="py-6 text-center text-sm text-slate-400">
      No customer reviews yet.
    </p>
  ) : (
    reviews.map((review) => (
      <div key={review.id} className="rounded-2xl bg-slate-50 p-4">
        <div className="flex items-start justify-between">
          <div className="flex gap-2">
            <div className="h-8 w-8 shrink-0 rounded-full bg-slate-200" />

            <div>
              <span className="text-sm font-bold text-slate-900">
                {review.seekerName || "Customer"}
              </span>

              <p className="text-xs text-slate-400">
                {review.createdAt
                  ? new Date(review.createdAt).toLocaleDateString()
                  : ""}
              </p>
            </div>
          </div>

          <Stars rating={Number(review.overallRating) || 0} />
        </div>

        <p className="mt-2 text-xs leading-5 text-slate-600">
          {review.comment || "No comment provided."}
        </p>

        {review.service && (
          <span className="mt-2 inline-block rounded-lg bg-sky-100 px-2 py-1 text-[10px] font-bold text-sky-700">
            {review.service}
          </span>
        )}
      </div>
    ))
  )}
</div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PersonalInfo;