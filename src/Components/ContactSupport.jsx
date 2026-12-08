
import React from "react";
import { ArrowLeft, MessageCircle, Mail, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ContactSupport() {
  const navigate = useNavigate();

  const whatsappNumber = "2347088071833";
  const supportEmail = "seggnath@gmail.com";

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello EasyReach Support, I need assistance with my account."
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const openEmail = () => {
    const subject = encodeURIComponent("EasyReach Support Request");
    const body = encodeURIComponent(
      "Hello EasyReach Support,\n\nI need assistance with:\n\n"
    );

    window.location.href =
      `mailto:${supportEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative mx-auto h-[926px] w-full sm:w-[640px] md:w-[768px] lg:w-[1024px] xl:w-[1280px] 2xl:w-[1536px] md:h-[1026px] lg:h-[1200px] overflow-hidden rounded-[35px] bg-[#F9FAFB]">

      <div className="absolute left-6 top-[70px] flex h-6 items-center gap-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeft size={24} className="text-[#1F2937]" />
        </button>

        <h1 className="text-[20px] font-bold text-[#1F2937]">
          Contact Support
        </h1>
      </div>

      <div className="absolute left-0 right-0 top-[125px] bottom-[24px] overflow-y-auto px-6 scrollbar-hide">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <MessageCircle size={30} className="text-[#008000]" />
          </div>

          <h2 className="text-[18px] font-bold text-gray-900">
            We're Here to Help
          </h2>

          <p className="mt-2 text-[13px] leading-5 text-gray-500">
            Have a question or need assistance? Reach out
            to our support team through either channel below.
          </p>
        </div>

        <div className="space-y-4">

          <button
            type="button"
            onClick={openWhatsApp}
            className="flex w-full items-center justify-between rounded-[20px] bg-white p-5 text-left shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                <MessageCircle size={23} className="text-[#008000]" />
              </div>

              <div>
                <p className="text-[14px] font-semibold text-gray-800">
                  WhatsApp Support
                </p>
                <p className="mt-1 text-[12px] text-gray-400">
                  +234 708 807 1833
                </p>
              </div>
            </div>

            <ChevronRight size={20} className="text-gray-400" />
          </button>

          <button
            type="button"
            onClick={openEmail}
            className="flex w-full items-center justify-between rounded-[20px] bg-white p-5 text-left shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                <Mail size={23} className="text-[#008000]" />
              </div>

              <div>
                <p className="text-[14px] font-semibold text-gray-800">
                  Email Support
                </p>
                <p className="mt-1 text-[12px] text-gray-400">
                  seggnath@gmail.com
                </p>
              </div>
            </div>

            <ChevronRight size={20} className="text-gray-400" />
          </button>

        </div>

        <p className="mt-8 text-center text-[12px] leading-5 text-gray-400">
          Thank you for choosing EasyReach. We're happy to assist you.
        </p>

      </div>

      <div className="absolute bottom-0 left-0 z-50 flex h-6 w-full items-center justify-center bg-[#F9FAFB]">
        <div className="h-1 w-[108px] rounded-full bg-black" />
      </div>

    </div>
  );
}

export default ContactSupport;
