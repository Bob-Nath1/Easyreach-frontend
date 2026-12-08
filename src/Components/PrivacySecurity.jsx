PrivacySecurity.jsx
import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Eye,
  MapPin,
  FileText,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function PrivacyItem({ icon: Icon, label, description, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between px-4 py-4 bg-white text-left border-b border-gray-100"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
          <Icon size={19} className="text-[#008000]" />
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-[14px] font-medium text-gray-800">
            {label}
          </span>
          <span className="text-[11px] text-gray-400">
            {description}
          </span>
        </div>
      </div>

      <ChevronRight size={20} className="text-gray-400 shrink-0" />
    </button>
  );
}

function PrivacySecurity() {
  const navigate = useNavigate();
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [otp, setOtp] = useState("");
const [otpSent, setOtpSent] = useState(false);
const [loading, setLoading] = useState(false);
const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
const [checkingTwoFactor, setCheckingTwoFactor] = useState(true);
const [message, setMessage] = useState("");
const [error, setError] = useState("");
const [disableMode, setDisableMode] = useState(false);
const [currentPassword, setCurrentPassword] = useState("");
const [disableOtp, setDisableOtp] = useState("");
const [disableOtpSent, setDisableOtpSent] = useState(false);

useEffect(() => {
  const fetchTwoFactorStatus = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/two-factor/status`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTwoFactorEnabled(data.twoFactorEnabled);
      }
    } catch (error) {
      console.error("Unable to fetch Two-Step Verification status:", error);
    } finally {
      setCheckingTwoFactor(false);
    }
  };

  fetchTwoFactorStatus();
}, []);

const requestEnableTwoFactor = async () => {
  setLoading(true);
  setError("");
  setMessage("");

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/two-factor/enable`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to send verification code.");
    }

    setOtpSent(true);
    setMessage(data.message);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

const verifyEnableTwoFactor = async () => {
  if (!/^\d{6}$/.test(otp)) {
    setError("Please enter a valid six-digit code.");
    return;
  }

  setLoading(true);
  setError("");
  setMessage("");

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/two-factor/verify-enable`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ otp }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Verification failed.");
    }

    setTwoFactorEnabled(true);
    setOtp("");
    setOtpSent(false);
    setMessage(data.message);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

const requestDisableTwoFactor = async () => {
  if (!currentPassword.trim()) {
    setError("Please enter your current password.");
    return;
  }

  setLoading(true);
  setError("");
  setMessage("");

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/two-factor/disable`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password: currentPassword }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to request verification code.");
    }

    setDisableOtpSent(true);
    setMessage(data.message);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

const verifyDisableTwoFactor = async () => {
  if (!/^\d{6}$/.test(disableOtp)) {
    setError("Please enter a valid six-digit code.");
    return;
  }

  setLoading(true);
  setError("");
  setMessage("");

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/two-factor/verify-disable`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ otp: disableOtp }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Verification failed.");
    }

    setTwoFactorEnabled(false);
    setDisableMode(false);
    setDisableOtpSent(false);
    setDisableOtp("");
    setCurrentPassword("");
    setMessage(data.message);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="relative mx-auto h-[926px] w-full sm:w-[640px] md:w-[768px] lg:w-[1024px] xl:w-[1280px] 2xl:w-[1536px] md:h-[1026px] lg:h-[1200px] overflow-hidden rounded-[35px] bg-[#F9FAFB]">

      {/* Header */}
      <div className="absolute left-6 top-[70px] flex h-6 items-center gap-6">
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-6 w-6 items-center justify-center"
        >
          <ArrowLeft size={24} className="text-[#1F2937]" />
        </button>

        <h1 className="text-[20px] font-bold text-[#1F2937]">
          Privacy & Security
        </h1>
      </div>

      
      {/* Content */}
      <div className="absolute left-0 right-0 top-[120px] bottom-[24px] overflow-y-auto scrollbar-hide px-6 pb-8">

        {showTwoFactor ? (
          <div className="rounded-[24px] bg-white p-5">
            <button
              type="button"
              onClick={() => setShowTwoFactor(false)}
              className="mb-5 flex items-center gap-2 text-sm font-medium text-[#008000]"
            >
              <ArrowLeft size={18} />
              Back to Privacy & Security
            </button>

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
              <ShieldCheck size={28} className="text-[#008000]" />
            </div>

            <h2 className="mb-2 text-lg font-bold text-gray-800">
              Two-Step Verification
            </h2>

            <p className="text-sm leading-6 text-gray-500">
              Add an extra layer of protection to your EasyReach account.
              When enabled, you'll need an email verification code when signing in.
            </p>

            <div className="mt-6 rounded-xl bg-gray-50 p-4">
              <p className="text-sm font-medium text-gray-800">
                Email verification
              </p>
              <p className="mt-1 text-xs text-gray-500">
                A six-digit code will be sent to your registered email address.
              </p>
            </div>

{checkingTwoFactor ? (
  <div className="mt-6 w-full rounded-xl bg-gray-100 py-3 text-center text-sm text-gray-500">
    Checking verification status...
  </div>
) : twoFactorEnabled ? (
  <>
    {!disableMode ? (
      <div className="mt-6">
        <div className="rounded-xl bg-green-50 p-4 text-center">
          <ShieldCheck className="mx-auto mb-2 text-[#008000]" size={26} />
          <p className="font-semibold text-[#008000]">
            Two-Step Verification is enabled
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setDisableMode(true);
            setMessage("");
            setError("");
          }}
          className="mt-4 w-full rounded-xl border border-red-200 py-3 font-semibold text-red-600"
        >
          Disable Two-Step Verification
        </button>
      </div>
    ) : !disableOtpSent ? (
      <div className="mt-6">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Enter your current password
        </label>

        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="Current password"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#008000]"
        />

        <button
          type="button"
          onClick={requestDisableTwoFactor}
          disabled={loading}
          className="mt-4 w-full rounded-xl bg-[#008000] py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Verifying password..." : "Continue"}
        </button>

        <button
          type="button"
          onClick={() => {
            setDisableMode(false);
            setCurrentPassword("");
            setError("");
            setMessage("");
          }}
          className="mt-3 w-full py-2 text-sm text-gray-500"
        >
          Cancel
        </button>
      </div>
    ) : (
      <div className="mt-6">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Enter the six-digit code sent to your email
        </label>

        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={disableOtp}
          onChange={(e) =>
            setDisableOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
          placeholder="000000"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-center text-xl tracking-[8px] outline-none focus:border-[#008000]"
        />

        <button
          type="button"
          onClick={verifyDisableTwoFactor}
          disabled={loading || disableOtp.length !== 6}
          className="mt-4 w-full rounded-xl bg-[#008000] py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Verifying code..." : "Confirm and Disable"}
        </button>

        <button
          type="button"
          onClick={() => {
            setDisableMode(false);
            setDisableOtpSent(false);
            setDisableOtp("");
            setCurrentPassword("");
            setError("");
            setMessage("");
          }}
          className="mt-3 w-full py-2 text-sm text-gray-500"
        >
          Cancel
        </button>
      </div>
    )}
  </>
) : !otpSent ? (
  <button
    type="button"
    onClick={requestEnableTwoFactor}
    disabled={loading}
    className="mt-6 w-full rounded-xl bg-[#008000] py-3 font-semibold text-white disabled:opacity-50"
  >
    {loading ? "Sending code..." : "Enable Two-Step Verification"}
  </button>
) : (
  <div className="mt-6">
    <label className="mb-2 block text-sm font-medium text-gray-700">
      Enter your six-digit verification code
    </label>

    <input
      type="text"
      inputMode="numeric"
      maxLength={6}
      value={otp}
      onChange={(e) =>
        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
      }
      placeholder="000000"
      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-center text-xl tracking-[8px] outline-none focus:border-[#008000]"
    />

    <button
      type="button"
      onClick={verifyEnableTwoFactor}
      disabled={loading || otp.length !== 6}
      className="mt-4 w-full rounded-xl bg-[#008000] py-3 font-semibold text-white disabled:opacity-50"
    >
      {loading ? "Verifying..." : "Verify Code"}
    </button>
  </div>
)}

{message && (
  <p className="mt-4 text-center text-sm text-green-700">
    {message}
  </p>
)}

{error && (
  <p className="mt-4 text-center text-sm text-red-600">
    {error}
  </p>
)}
          </div>
        ) : (
          <>
            {/* ACCOUNT SECURITY */}
            <p className="mb-3 text-[12px] font-bold text-gray-500">
              ACCOUNT SECURITY
            </p>

            <div className="mb-6 overflow-hidden rounded-[24px] bg-white">
              <PrivacyItem
                icon={ShieldCheck}
                label="Two-Step Verification"
                description="Add extra protection to your account"
                onClick={() => setShowTwoFactor(true)}
              />
            </div>

            {/* PRIVACY CONTROLS */}
            

            <div className="mb-6 overflow-hidden rounded-[24px] bg-white">
              

             
            </div>

            {/* YOUR DATA */}
            
{/* YOUR DATA */}
<p className="mb-3 text-[12px] font-bold text-gray-500">
  YOUR DATA
</p>

<div className="overflow-hidden rounded-[24px] bg-white">
  <button
    type="button"
    onClick={() => setShowPrivacyPolicy(!showPrivacyPolicy)}
    className="flex w-full items-center justify-between border-b border-gray-100 bg-white px-4 py-4 text-left"
    aria-expanded={showPrivacyPolicy}
  >
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
        <FileText size={19} className="text-[#008000]" />
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-[14px] font-medium text-gray-800">
          Privacy Policy
        </span>
        <span className="text-[11px] text-gray-400">
          Learn how EasyReach handles your data
        </span>
      </div>
    </div>

    <ChevronRight
      size={20}
      className={`shrink-0 text-gray-400 transition-transform duration-200 ${
        showPrivacyPolicy ? "rotate-90" : ""
      }`}
    />
  </button>

  {showPrivacyPolicy && (
    <div className="space-y-5 px-4 py-5 text-[13px] leading-6 text-gray-600">

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          1. Introduction
        </h3>
        <p>
          Welcome to EasyReach. EasyReach connects people seeking
          services with individuals, businesses and organisations
          providing those services. We respect your privacy and
          explain below how information relating to your use of
          our platform is handled.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          2. Information We Collect
        </h3>
        <p>
          Depending on how you use EasyReach, information may include:
        </p>
        <ul className="ml-5 list-disc space-y-1">
          <li>Name, email address and phone number.</li>
          <li>Account and profile information.</li>
          <li>Profile photographs and provider business details.</li>
          <li>Services, pricing and quotation information.</li>
          <li>Bookings, service requests and transaction records.</li>
          <li>Messages, feedback and support requests.</li>
          <li>Location information where permission is granted.</li>
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          3. How We Use Your Information
        </h3>
        <p>
          We may use information to create and manage accounts,
          connect users with service providers, facilitate bookings,
          support communication, process transactions, send
          verification codes, provide customer support and improve
          EasyReach.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          4. Information Sharing
        </h3>
        <p>
          Relevant information may be shared between service seekers
          and providers when necessary to respond to service requests
          or fulfil bookings. Information may also be processed by
          technology, hosting, communication and payment partners
          where necessary to operate the platform.
        </p>
        <p className="mt-2">
          We do not intend to sell users' personal information.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          5. Location Information
        </h3>
        <p>
          With your permission, EasyReach may use location information
          to help identify nearby providers, support distance-based
          pricing and facilitate location-related services. You can
          manage location permissions through your device settings.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          6. Account and Data Security
        </h3>
        <p>
          We take reasonable technical and organisational measures
          to protect personal information against unauthorised access,
          loss, misuse or disclosure. These measures may include
          password protection, email verification and Two-Step
          Verification. However, no online platform can guarantee
          absolute security.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          7. Data Retention
        </h3>
        <p>
          Personal information may be retained for as long as
          reasonably necessary to provide our services, maintain
          relevant records, resolve disputes and meet applicable
          legal obligations.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          8. Your Privacy Rights
        </h3>
        <p>
          Subject to applicable laws, including the Nigeria Data
          Protection Act, you may have rights to request access
          to your personal information, correct inaccurate details,
          request deletion where applicable, object to certain
          processing and withdraw consent where processing is
          based on consent.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          9. Third-Party Services
        </h3>
        <p>
          EasyReach may use third-party services to support its
          operations. Those services may process information
          according to their own privacy policies and applicable
          agreements.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          10. Children's Privacy
        </h3>
        <p>
          EasyReach is not intended for children to use in ways
          prohibited by applicable data protection laws. We will
          take appropriate steps if we become aware of unlawful
          collection of a child's personal information.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          11. Changes to This Policy
        </h3>
        <p>
          We may update this Privacy Policy when our services,
          practices or legal obligations change. Updated versions
          will be made available through EasyReach.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-gray-800">
          12. Contact EasyReach
        </h3>
        <p>
          For questions, privacy concerns or requests relating
          to your personal information, please contact our
          support team through the official EasyReach support
          channel.
        </p>
      </div>

      <div className="border-t border-gray-100 pt-4 text-center">
        <p className="font-bold text-[#008000]">
          EasyReach
        </p>
        <p className="text-xs text-gray-400">
          Connecting People to Services.
        </p>
      </div>
    </div>
  )}
</div>
          </>
        )}
      </div>


      {/* Bottom Home Indicator */}
      <div className="absolute bottom-0 left-0 z-50 flex h-6 w-full items-center justify-center bg-[#F9FAFB]">
        <div className="h-1 w-[108px] rounded-full bg-black" />
      </div>
    </div>
  );
}

export default PrivacySecurity;
