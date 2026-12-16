import React, { useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  UserRound,
  MapPin,
  CreditCard,
  Bell,
  ShieldCheck,
  Languages,
  Banknote,
  Ruler,
  Sun,
  HelpCircle,
  Headphones,
  TriangleAlert,
  FileText,
  Shield,
  Info,
  LogOut,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function SettingsItem({
  icon: Icon,
  label,
  value,
  danger = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full h-[72px] flex flex-col items-start bg-white"
    >
      <div className="w-full h-[56px] flex items-center px-4 pt-4">
        <div className="w-full flex items-center justify-between">
          {/* Left side */}
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                danger ? "bg-red-100" : "bg-green-50"
              }`}
            >
              <Icon
                size={19}
                strokeWidth={2}
                className={danger ? "text-red-500" : "text-[#008000]"}
              />
            </div>

            <span
              className={`text-[14px] leading-[17px] ${
                danger
                  ? "font-bold text-red-500"
                  : "font-normal text-gray-800"
              }`}
            >
              {label}
            </span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {value && (
              <span className="text-[12px] leading-[15px] text-gray-400">
                {value}
              </span>
            )}

            <ChevronRight
              size={20}
              strokeWidth={1.8}
              className="text-gray-400"
            />
          </div>
        </div>
      </div>

      <div className="w-full border-b-[0.8px] border-gray-100" />
    </button>
  );
}

function SectionTitle({ children }) {
  return (
    <div className="w-full h-[15px] px-6 flex items-center">
      <p className="text-[12px] leading-[15px] font-bold text-gray-500">
        {children}
      </p>
    </div>
  );
}

function Settings() {
  const navigate = useNavigate();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
const [showAbout, setShowAbout] = useState(false);
const [deletePassword, setDeletePassword] = useState("");
const [deleteError, setDeleteError] = useState("");
const [deleting, setDeleting] = useState(false);

  const handleBack = () => {
    navigate(-1);
  };

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("profile");
  localStorage.removeItem("providerProfile");

  navigate("/signin", { replace: true });
};

const handleDeleteAccount = () => {
  setDeletePassword("");
  setDeleteError("");
  setShowDeleteModal(true);
};

const confirmDeleteAccount = async () => {
  if (!deletePassword.trim()) {
    setDeleteError("Please enter your current password.");
    return;
  }

  const token = localStorage.getItem("token");

  if (!token) {
    setDeleteError("Your session has expired. Please sign in again.");
    return;
  }

  try {
    setDeleting(true);
    setDeleteError("");

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/users/delete-account`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          password: deletePassword,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setDeleteError(data.message || "Unable to delete your account.");
      return;
    }

    if (!data.cloudinaryCleanupComplete) {
      console.warn("Account deleted, but some Cloudinary files may remain.");
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("profile");
    localStorage.removeItem("providerProfile");

    navigate("/signin", { replace: true });
  } catch (error) {
    console.error("Account deletion error:", error);
    setDeleteError("Network error. Please try again.");
  } finally {
    setDeleting(false);
  }
};
  return (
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
      
      {/* =========================
          HEADER
      ========================== */}
      <div className="absolute left-6 top-[70px] h-6 flex items-center gap-6">
        <button
          onClick={handleBack}
          className="w-6 h-6 flex items-center justify-center"
          aria-label="Go back"
        >
          <ArrowLeft
            size={24}
            strokeWidth={2}
            className="text-[#1F2937]"
          />
        </button>

        <h1 className="text-[20px] leading-6 font-bold text-[#1F2937]">
          Settings
        </h1>
      </div>

      {/* =========================
          SCROLLABLE CONTENT
      ========================== */}
   <div
  className="
    absolute
    left-0
    right-0
    top-[110px]
    bottom-[24px]
    w-full
    overflow-y-auto
    scrollbar-hide
  "
>
        <div className="w-full flex flex-col items-center gap-4 pb-8">
          {/* =========================
              ACCOUNT
          ========================== */}
          <SectionTitle>ACCOUNT</SectionTitle>

          <div className="w-[380px] bg-white rounded-[24px] overflow-hidden">
           




            <SettingsItem
              icon={MapPin}
              label="Location Settings"
              onClick={() => navigate("/enter-location")}
            />

             
          </div>



          {/* =========================
              SUPPORT & LEGAL
          ========================== */}
          <SectionTitle>SUPPORT & LEGAL</SectionTitle>

          <div className="w-[380px] bg-white rounded-[24px] overflow-hidden">

            <SettingsItem
              icon={Headphones}
              label="Contact Support"
              onClick={() => navigate("/contactsupport")}
            />

    

            {/* Terms of Service */}
<div className="border-b border-gray-100">
  <button
    onClick={() => setShowTerms(!showTerms)}
    className="w-full flex items-center justify-between py-4 px-6 text-left"
  >
    <div className="flex items-center gap-3">
      <FileText size={20} className="text-gray-600" />
      <span className="text-sm font-medium text-gray-800">
        Terms of Service
      </span>
    </div>

    <ChevronRight
      size={18}
      className={`text-gray-400 transition-transform ${
        showTerms ? "rotate-90" : ""
      }`}
    />
  </button>

  {showTerms && (
    <div className="px-5 pb-5 text-sm leading-6 text-gray-600">
      {/* We will put the full Terms of Service content here next. */}
      <div className="space-y-5">
  <div>
    <h3 className="font-semibold text-gray-800">1. Acceptance of Terms</h3>
    <p>
      By accessing or using EasyReach, you agree to these Terms of
      Service. If you do not agree, please do not use the platform.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">2. About EasyReach</h3>
    <p>
      EasyReach is a platform that connects people seeking services
      with individuals, businesses, and organizations offering those
      services. EasyReach facilitates connections but does not
      automatically become a party to agreements between users.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">3. Eligibility and Accounts</h3>
    <p>
      You must provide accurate information when creating an account
      and keep your login details confidential. You are responsible
      for activities carried out through your account. You must not
      impersonate another person or provide misleading information.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">4. User Responsibilities</h3>
    <p>
      All users must communicate respectfully, provide truthful
      information, and use EasyReach lawfully. Harassment, fraud,
      misleading listings, abusive conduct, and misuse of the platform
      are prohibited.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">5. Service Providers</h3>
    <p>
      Providers are responsible for the accuracy of their profiles,
      service descriptions, availability, qualifications, and prices.
      Providers must deliver agreed services professionally and
      communicate any changes to the seeker promptly.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">6. Service Pricing and Payments</h3>
    <p>
      Providers may offer fixed-price services, distance-based
      pricing, quotation-based services, or non-commercial services
      that are provided without charge. Users should review the
      applicable price or quotation and agree on payment arrangements
      before a service begins. Any payment handled through EasyReach
      will be subject to the terms displayed for that transaction.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">7. Bookings and Cancellations</h3>
    <p>
      Users should confirm service details, timing, location, and
      applicable charges before accepting a booking. Cancellations,
      rescheduling, refunds, and disputes may be subject to the
      applicable booking terms and any agreement between the parties.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">8. Communication</h3>
    <p>
      EasyReach may provide communication features to help seekers
      and providers discuss services. Users must not use these
      features for spam, harassment, fraud, or unlawful activities.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">9. Prohibited Activities</h3>
    <p>
      Users must not attempt to disrupt the platform, access another
      user's account, upload malicious content, misuse personal
      information, or engage in illegal activities through EasyReach.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">10. Limitation of Responsibility</h3>
    <p>
      EasyReach works to provide a reliable platform but cannot
      guarantee the quality, safety, availability, or outcome of
      services offered by independent providers. Users should make
      informed decisions before engaging a provider. Nothing in these
      terms excludes liability where applicable law does not permit
      such exclusion.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">11. Account Suspension or Termination</h3>
    <p>
      EasyReach may restrict, suspend, or terminate accounts where
      there is a reasonable basis to believe that a user has violated
      these terms, engaged in fraud, or threatened the safety or
      integrity of the platform. Users may also stop using EasyReach
      and request account deletion, subject to applicable legal
      retention requirements.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">12. Changes and Governing Law</h3>
    <p>
      EasyReach may update these terms as the platform develops.
      Updated terms will be made available through the platform.
      These terms are governed by the laws of the Federal Republic
      of Nigeria, subject to applicable consumer and data-protection
      laws.
    </p>
  </div>

  <div>
    <h3 className="font-semibold text-gray-800">13. Contact Us</h3>
    <p>
      If you have questions about these Terms of Service, contact
      EasyReach at:
    </p>
    <p className="font-medium text-green-700">
      seggnath@gmail.com
    </p>
    <p className="font-medium text-green-700">
      WhatsApp: +234 708 807 1833
    </p>
  </div>
</div>
    </div>
  )}
</div>

            <SettingsItem
              icon={Shield}
              label="Privacy Policy"
              onClick={() => console.log("Privacy Policy")}
            />

           
<button
  type="button"
  onClick={() => setShowAbout(!showAbout)}
  className="w-full h-[72px] flex flex-col items-start bg-white"
>
  <div className="w-full h-[56px] flex items-center px-4 pt-4">
    <div className="w-full flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-50">
          <Info size={19} className="text-[#008000]" />
        </div>
        <span className="text-[14px] text-gray-800">
          About EasyReach
        </span>
      </div>

      <ChevronRight
        size={20}
        className={`text-gray-400 transition-transform ${
          showAbout ? "rotate-90" : ""
        }`}
      />
    </div>
  </div>
  <div className="w-full border-b-[0.8px] border-gray-100" />
</button>

{showAbout && (
  <div className="px-5 py-5 text-left text-[13px] leading-6 text-gray-600 space-y-4">

    <div className="text-center pb-3">
      <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
        <img
          src="/EasyReach.png"
          alt="EasyReach logo"
          className="h-12 w-12 object-contain"
        />
      </div>

      <h3 className="text-[18px] font-bold text-[#008000]">
        EasyReach
      </h3>

      <p className="mt-1 text-[12px] text-gray-400">
        Connecting People to the Services They Need
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">Who We Are</h3>
      <p>
        EasyReach is a service discovery and connection platform
        designed to make it easier for people to find and connect
        with service providers. We bring seekers and providers
        together in one convenient digital space.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">Our Mission</h3>
      <p>
        Our mission is to simplify access to everyday services,
        help people discover available service providers and
        create opportunities for providers to reach more customers.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">What We Do</h3>
      <p>
        EasyReach helps users discover services, explore provider
        profiles, communicate about their needs and arrange
        services that suit their requirements.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">For Service Seekers</h3>
      <p>
        Seekers can explore available services, review provider
        information, make enquiries, request quotations and connect
        with providers for services they need.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">For Service Providers</h3>
      <p>
        Providers can showcase their services, share relevant
        information, manage enquiries and connect with potential
        customers through the platform.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">Flexible Service Arrangements</h3>
      <p>
        EasyReach accommodates different service arrangements,
        including fixed pricing, distance-based pricing,
        quotation-based pricing and non-commercial services
        that are offered without charge.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">Our Commitment</h3>
      <p>
        We aim to provide a convenient, accessible and user-friendly
        platform where people can discover services and build
        meaningful connections with service providers.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-gray-800">Get in Touch</h3>
      <p>
        Have a question or suggestion? Our support team is available
        through WhatsApp or email.
      </p>
      <p className="mt-2">
        Email: seggnath@gmail.com
      </p>
      <p>
        WhatsApp: +234 708 807 1833
      </p>
    </div>

    <div className="border-t border-gray-100 pt-3 text-center">
      <p className="text-[11px] text-gray-400">
        EasyReach v1.2.5 • © 2026
      </p>
      <p className="mt-1 text-[11px] text-gray-400">
        Connecting people. Making services easier to reach.
      </p>
    </div>

  </div>
)}

          </div>

          {/* =========================
              DANGER ZONE
          ========================== */}
          <SectionTitle>DANGER ZONE</SectionTitle>

          <div className="w-[380px] bg-white rounded-[24px] overflow-hidden">
            <SettingsItem
              icon={LogOut}
              label="Log Out"
              danger={false}
              onClick={handleLogout}
            />

            <SettingsItem
              icon={Trash2}
              label="Delete Account"
              danger={true}
              onClick={handleDeleteAccount}
            />
          </div>

          {/* =========================
              VERSION
          ========================== */}
          <p className="text-[12px] leading-[15px] text-[#94A3B8]">
            EasyReach v1.2.5 • © 2026
          </p>
        </div>
      </div>

      {/* =========================
    DELETE ACCOUNT MODAL
========================== */}
{showDeleteModal && (
  <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-5">

    <div className="w-full max-w-[380px] rounded-[24px] bg-white p-6 shadow-xl">

      <div className="mb-4 flex justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
          <TriangleAlert size={27} className="text-red-500" />
        </div>
      </div>

      <h2 className="text-center text-[19px] font-bold text-gray-900">
        Delete Account?
      </h2>

      <p className="mt-3 text-center text-[13px] leading-5 text-gray-500">
        This action is permanent. Your account and associated data
        will be deleted and cannot be recovered.
      </p>

      <div className="mt-5">
        <label className="mb-2 block text-[13px] font-semibold text-gray-700">
          Enter your current password
        </label>

        <input
          type="password"
          value={deletePassword}
          onChange={(e) => setDeletePassword(e.target.value)}
          placeholder="Enter your password"
          disabled={deleting}
          className="h-12 w-full rounded-xl border border-gray-200 px-4 text-[14px] outline-none focus:border-[#008000]"
        />
      </div>

      {deleteError && (
        <p className="mt-3 text-center text-[12px] text-red-500">
          {deleteError}
        </p>
      )}

      <div className="mt-6 flex gap-3">

        <button
          type="button"
          disabled={deleting}
          onClick={() => setShowDeleteModal(false)}
          className="h-12 flex-1 rounded-xl border border-gray-200 text-[13px] font-semibold text-gray-700 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={deleting}
          onClick={confirmDeleteAccount}
          className="h-12 flex-1 rounded-xl bg-red-500 text-[13px] font-semibold text-white disabled:opacity-50"
        >
          {deleting ? "Deleting..." : "Delete Account"}
        </button>

      </div>
    </div>
  </div>
)}

      {/* =========================
          BOTTOM HOME INDICATOR
      ========================== */}
     <div className="absolute bottom-0 left-0 z-50 h-6 w-full flex items-center justify-center bg-[#F9FAFB]">
  <div className="h-1 w-[108px] rounded-full bg-black" />
</div>
    </div>
  );
}

export default Settings;