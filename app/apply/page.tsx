"use client";

import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  UserRound,
  Copy,
  Check,
} from "lucide-react";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

type Source =
  | "AJFT2026"
  | "AJMS2026";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  disabilityType: string;
  disabilityPercentage: string;
  address: string;
  village: string;
  district: string;
  state: string;
  pincode: string;
  assistanceType: string;
  description: string;
};

const initialForm: FormData = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  disabilityType: "",
  disabilityPercentage: "",
  address: "",
  village: "",
  district: "",
  state: "Bihar",
  pincode: "",
  assistanceType: "",
  description: "",
};

export default function ApplyPage() {
  const { language } = useLanguage();

  const hi = language === "hi";

  const [form, setForm] =
    useState<FormData>(
      initialForm
    );

  const [visitorId, setVisitorId] =
    useState("");

  const [source, setSource] =
    useState<Source>("AJMS2026");

  const [pageLoading, setPageLoading] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  /*
   * =========================================================
   * LOAD PUBLIC APPLICATION CONTEXT
   *
   * NO LOGIN REQUIRED
   * =========================================================
   */

  useEffect(() => {
    let cancelled = false;

    async function loadApplicationContext() {
      try {
        /*
         * -----------------------------------------------------
         * READ URL
         * -----------------------------------------------------
         */

        const params =
          new URLSearchParams(
            window.location.search
          );

        const urlVisitorId =
          (
            params.get(
              "visitorId"
            ) || ""
          ).trim();

        const urlSource =
          (
            params.get(
              "source"
            ) || "AJMS2026"
          )
            .trim()
            .toUpperCase();

        /*
         * -----------------------------------------------------
         * VALID SOURCE
         * -----------------------------------------------------
         */

        const validSource: Source =
          urlSource === "AJFT2026"
            ? "AJFT2026"
            : "AJMS2026";

        /*
         * -----------------------------------------------------
         * SAVE CONTEXT
         * -----------------------------------------------------
         */

        if (urlVisitorId) {
          setVisitorId(
            urlVisitorId
          );
        }

        setSource(
          validSource
        );

        /*
         * -----------------------------------------------------
         * IF NO VISITOR ID
         *
         * Direct /apply access should still work.
         * Start visitor automatically.
         * -----------------------------------------------------
         */

        if (!urlVisitorId) {
          const response =
            await fetch(
              "/api/visitor/start",
              {
                method: "POST",

                headers: {
                  "Content-Type":
                    "application/json",
                },

                credentials: "include",

                body: JSON.stringify({
                  source:
                    validSource,

                  sourceWebsite:
                    validSource ===
                    "AJFT2026"
                      ? "ajftrust.org"
                      : "ajmsbihar.org",
                }),
              }
            );

          const contentType =
            response.headers.get(
              "content-type"
            ) || "";

          if (
            !contentType.includes(
              "application/json"
            )
          ) {
            throw new Error(
              "Visitor service returned an invalid response."
            );
          }

          const result =
            await response.json();

          if (
            !response.ok ||
            !result.success
          ) {
            throw new Error(
              result.message ||
                "Unable to start application session."
            );
          }

          const generatedVisitorId =
            result.visitorId ||
            result.visitor?.visitorId;

          if (
            !generatedVisitorId
          ) {
            throw new Error(
              "Visitor ID could not be generated."
            );
          }

          if (!cancelled) {
            setVisitorId(
              String(
                generatedVisitorId
              )
            );

            /*
             * Replace URL so that the ID
             * remains visible and reusable.
             */

            const nextUrl =
              `/apply?visitorId=${encodeURIComponent(
                String(
                  generatedVisitorId
                )
              )}&source=${encodeURIComponent(
                validSource
              )}`;

            window.history.replaceState(
              {},
              "",
              nextUrl
            );
          }
        }

      } catch (err) {
        console.error(
          "DIVYANG APPLICATION CONTEXT ERROR:",
          err
        );

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : hi
                ? "पोर्टल तैयार नहीं हो सका।"
                : "Unable to prepare the application portal."
          );
        }
      } finally {
        if (!cancelled) {
          setPageLoading(false);
        }
      }
    }

    loadApplicationContext();

    return () => {
      cancelled = true;
    };
  }, [hi]);

  /*
   * =========================================================
   * UPDATE FIELD
   * =========================================================
   */

  function updateField(
    field: keyof FormData,
    value: string
  ) {
    setForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  }

  /*
   * =========================================================
   * COPY APPLICATION ID
   * =========================================================
   */

  async function copyApplicationId() {
    if (!success) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        success
      );

      setCopied(true);

      window.setTimeout(
        () => {
          setCopied(false);
        },
        1800
      );
    } catch {
      setCopied(false);
    }
  }

  /*
   * =========================================================
   * SUBMIT
   * =========================================================
   */

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    /*
     * -------------------------------------------------------
     * BASIC CLIENT VALIDATION
     * -------------------------------------------------------
     */

    if (
      form.fullName.trim().length <
      2
    ) {
      setError(
        hi
          ? "कृपया पूरा नाम दर्ज करें।"
          : "Please enter your full name."
      );

      return;
    }

    if (
      !/^[0-9]{10}$/.test(
        form.phone.replace(
          /\D/g,
          ""
        )
      )
    ) {
      setError(
        hi
          ? "कृपया 10 अंकों का मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit mobile number."
      );

      return;
    }

    if (
      form.pincode &&
      !/^[0-9]{6}$/.test(
        form.pincode.trim()
      )
    ) {
      setError(
        hi
          ? "कृपया सही 6 अंकों का पिन कोड दर्ज करें।"
          : "Please enter a valid 6-digit PIN code."
      );

      return;
    }

    if (!visitorId) {
      setError(
        hi
          ? "आवेदन पहचान संख्या तैयार नहीं हुई। कृपया पेज दोबारा खोलें।"
          : "Application identification could not be created. Please reopen the page."
      );

      return;
    }

    try {
      setLoading(true);

      /*
       * -------------------------------------------------------
       * SUBMISSION PAYLOAD
       * -------------------------------------------------------
       *
       * IMPORTANT:
       * visitorId + source are explicitly sent to API.
       * -------------------------------------------------------
       */

      const payload = {
        ...form,

        visitorId,

        source,

        sourceWebsite:
          source ===
          "AJFT2026"
            ? "ajftrust.org"
            : "ajmsbihar.org",
      };

      const response =
        await fetch(
          "/api/assistance/apply",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            credentials: "include",

            body: JSON.stringify(
              payload
            ),
          }
        );

      const contentType =
        response.headers.get(
          "content-type"
        ) || "";

      if (
        !contentType.includes(
          "application/json"
        )
      ) {
        throw new Error(
          hi
            ? "सर्वर से सही response नहीं मिला।"
            : "The server returned an invalid response."
        );
      }

      const result =
        await response.json();

      /*
       * -------------------------------------------------------
       * NEVER REDIRECT TO LOGIN
       * -------------------------------------------------------
       */

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            (
              hi
                ? "आवेदन जमा नहीं हो सका।"
                : "Unable to submit application."
            )
        );
      }

      /*
       * -------------------------------------------------------
       * APPLICATION ID
       * -------------------------------------------------------
       */

      const application =
        result.application;

      const applicationId =
        application?.applicationId ||
        result.applicationId;

      if (!applicationId) {
        throw new Error(
          hi
            ? "आवेदन जमा हुआ लेकिन Application ID नहीं मिली।"
            : "Application was submitted but no Application ID was returned."
        );
      }

      setSuccess(
        String(applicationId)
      );

      /*
       * -------------------------------------------------------
       * KEEP BASIC DATA
       * -------------------------------------------------------
       */

      setForm(
        (current) => ({
          ...initialForm,

          fullName:
            application?.fullName ||
            current.fullName,

          email:
            current.email,

          phone:
            current.phone,

          state:
            current.state ||
            "Bihar",
        })
      );

      /*
       * Keep visitorId/source.
       */

    } catch (err) {
      console.error(
        "DIVYANG APPLICATION SUBMIT ERROR:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : hi
            ? "आवेदन जमा नहीं हो सका।"
            : "Unable to submit application."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
   * =========================================================
   * PAGE LOADING
   * =========================================================
   */

  if (pageLoading) {
    return (
      <main
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-gradient-to-br
          from-[#F4FAF9]
          via-white
          to-[#EDF8F7]
          px-5
        "
      >
        <div className="text-center">

          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-[#E5F6F4]
              text-[#087F8C]
            "
          >
            <Accessibility
              size={30}
            />
          </div>

          <div
            className="
              mx-auto
              mt-5
              h-9
              w-9
              animate-spin
              rounded-full
              border-4
              border-[#D9EEEE]
              border-t-[#087F8C]
            "
          />

          <p
            className="
              mt-4
              text-xs
              font-bold
              text-[#71848F]
            "
          >
            {hi
              ? "दिव्यांग सहायता पोर्टल तैयार हो रहा है..."
              : "Preparing the Divyang Assistance Portal..."}
          </p>

        </div>
      </main>
    );
  }

  /*
   * =========================================================
   * SUCCESS
   * =========================================================
   */

  if (success) {
    return (
      <main
        lang={
          hi
            ? "hi"
            : "en"
        }
        className="
          min-h-screen
          bg-[#F4FAF9]
        "
      >

        {/* TOP */}

        <div
          className="
            bg-[#063B4A]
            py-3
          "
        >
          <div
            className="
              mx-auto
              flex
              max-w-7xl
              items-center
              justify-between
              px-4
              sm:px-6
              lg:px-8
            "
          >

            <span
              className="
                hidden
                text-[9px]
                font-bold
                uppercase
                tracking-[0.15em]
                text-white/70
                sm:block
              "
            >
              AJMS Bihar • Divyang Assistance
            </span>

            <div className="ml-auto">
              <LanguageToggle />
            </div>

          </div>
        </div>

        {/* SUCCESS */}

        <section
          className="
            flex
            min-h-[80vh]
            items-center
            justify-center
            px-4
            py-10
          "
        >

          <div
            className="
              w-full
              max-w-xl
              rounded-[30px]
              border
              border-[#DCEAE9]
              bg-white
              p-7
              text-center
              shadow-[0_25px_80px_rgba(16,60,70,0.12)]
              sm:p-10
            "
          >

            <div
              className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-[#E5F7F2]
                text-[#087F8C]
              "
            >
              <CheckCircle2
                size={42}
              />
            </div>

            <p
              className="
                mt-6
                text-[10px]
                font-black
                uppercase
                tracking-[0.22em]
                text-[#087F8C]
              "
            >
              {hi
                ? "आवेदन सफल"
                : "Application Submitted"}
            </p>

            <h1
              className="
                mt-2
                text-2xl
                font-black
                text-[#14384A]
                sm:text-3xl
              "
            >
              {hi
                ? "आपका आवेदन प्राप्त हो गया है"
                : "Your application has been received"}
            </h1>

            <p
              className="
                mt-4
                text-sm
                leading-6
                text-[#71848F]
              "
            >
              {hi
                ? "आपका आवेदन हमारी टीम को भेज दिया गया है। नीचे दिए गए आवेदन नंबर को सुरक्षित रखें।"
                : "Your application has been sent to our team. Please keep the Application ID safe."}
            </p>

            {/* APPLICATION ID */}

            <div
              className="
                mt-7
                rounded-2xl
                bg-[#F1F8F7]
                p-5
              "
            >

              <p
                className="
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.18em]
                  text-[#81929A]
                "
              >
                Application ID
              </p>

              <p
                className="
                  mt-2
                  break-all
                  text-xl
                  font-black
                  tracking-wider
                  text-[#087F8C]
                "
              >
                {success}
              </p>

              <button
                type="button"
                onClick={
                  copyApplicationId
                }
                className="
                  mx-auto
                  mt-4
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[#CFE2E2]
                  bg-white
                  px-4
                  py-2
                  text-[10px]
                  font-black
                  text-[#087F8C]
                  transition
                  hover:bg-[#EEF7F7]
                "
              >

                {copied ? (
                  <Check size={13} />
                ) : (
                  <Copy size={13} />
                )}

                {copied
                  ? hi
                    ? "कॉपी हो गया"
                    : "Copied"
                  : hi
                    ? "ID कॉपी करें"
                    : "Copy ID"}

              </button>

            </div>

            {/* SOURCE */}

            <div
              className="
                mt-4
                flex
                items-center
                justify-center
                gap-2
                text-[9px]
                font-bold
                text-[#81929A]
              "
            >

              <ShieldCheck
                size={13}
                className="text-[#087F8C]"
              />

              Source:
              {" "}
              {source}

            </div>

            {/* ACTIONS */}

            <div
              className="
                mt-6
                grid
                gap-3
                sm:grid-cols-2
              "
            >

              <a
                href="/application-status"
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#087F8C]
                  px-5
                  py-3.5
                  text-sm
                  font-black
                  text-white
                  transition
                  hover:bg-[#066F79]
                "
              >
                {hi
                  ? "आवेदन की स्थिति देखें"
                  : "Check Application Status"}

                <ArrowRight
                  size={16}
                />
              </a>

              <a
                href="/"
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-[#D8E6E8]
                  px-5
                  py-3.5
                  text-sm
                  font-black
                  text-[#087F8C]
                  transition
                  hover:bg-[#F2F8F8]
                "
              >
                {hi
                  ? "मुख्य पोर्टल"
                  : "Main Portal"}
              </a>

            </div>

          </div>

        </section>
      </main>
    );
  }

  /*
   * =========================================================
   * FORM
   * =========================================================
   */

  return (
    <main
      lang={
        hi
          ? "hi"
          : "en"
      }
      className="
        min-h-screen
        bg-[#F4FAF9]
        text-[#163447]
      "
    >

      {/* =====================================================
          TOP BAR
      ====================================================== */}

      <div
        className="
          bg-[#063B4A]
          text-white
        "
      >

        <div
          className="
            mx-auto
            flex
            min-h-12
            max-w-7xl
            items-center
            justify-between
            px-4
            sm:px-6
            lg:px-8
          "
        >

          <div
            className="
              flex
              items-center
              gap-2
              text-[11px]
              font-semibold
            "
          >

            <Accessibility
              size={17}
            />

            <span>
              {hi
                ? "सरल, सम्मानजनक और सुलभ सहायता"
                : "Simple, dignified and accessible assistance"}
            </span>

          </div>

          <LanguageToggle />

        </div>

      </div>

      {/* =====================================================
          HEADER
      ====================================================== */}

      <header
        className="
          border-b
          border-[#DCEBEA]
          bg-white
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
            gap-4
            px-4
            py-4
            sm:px-6
            lg:px-8
          "
        >

          <div
            className="
              flex
              min-w-0
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-2xl
                bg-[#07838C]
                text-white
              "
            >
              <Accessibility
                size={24}
              />
            </div>

            <div
              className="
                min-w-0
              "
            >

              <p
                className="
                  truncate
                  text-[8px]
                  font-black
                  uppercase
                  tracking-[0.24em]
                  text-[#07838C]
                "
              >
                Anand Jivan Foundation Trust
              </p>

              <p
                className="
                  text-base
                  font-black
                  text-[#12384A]
                  sm:text-lg
                "
              >
                {hi
                  ? "दिव्यांग सहायता पोर्टल"
                  : "Divyang Assistance Portal"}
              </p>

            </div>

          </div>

          <a
            href="/"
            className="
              inline-flex
              shrink-0
              items-center
              gap-2
              rounded-xl
              px-3
              py-2
              text-xs
              font-black
              text-[#087F8C]
              transition
              hover:bg-[#EEF7F7]
            "
          >

            <ArrowLeft
              size={15}
            />

            <span className="hidden sm:inline">
              {hi
                ? "मुख्य पोर्टल"
                : "Main Portal"}
            </span>

          </a>

        </div>

      </header>

      {/* =====================================================
          MAIN
      ====================================================== */}

      <section
        className="
          px-4
          py-7
          sm:px-6
          lg:px-8
          lg:py-10
        "
      >

        <div
          className="
            mx-auto
            max-w-6xl
          "
        >

          {/* =================================================
              PORTAL ID
          ================================================== */}

          <div
            className="
              mb-5
              flex
              flex-col
              gap-3
              rounded-2xl
              border
              border-[#CFE3E4]
              bg-white
              p-4
              shadow-sm
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            <div
              className="
                flex
                items-center
                gap-3
              "
            >

              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#E7F6F5]
                  text-[#087F8C]
                "
              >
                <ShieldCheck
                  size={17}
                />
              </div>

              <div>

                <p
                  className="
                    text-[8px]
                    font-black
                    uppercase
                    tracking-[0.18em]
                    text-[#81929A]
                  "
                >
                  {hi
                    ? "आवेदक पहचान"
                    : "Applicant Identification"}
                </p>

                <p
                  className="
                    mt-0.5
                    break-all
                    text-[11px]
                    font-black
                    text-[#087F8C]
                  "
                >
                  {visitorId ||
                    "Creating secure ID..."}
                </p>

              </div>

            </div>

            <div
              className="
                rounded-full
                bg-[#EEF7F7]
                px-3
                py-1.5
                text-center
                text-[8px]
                font-black
                text-[#087F8C]
              "
            >
              {source}
            </div>

          </div>

          {/* =================================================
              TITLE
          ================================================== */}

          <div
            className="
              mb-7
            "
          >

            <div
              className="
                flex
                items-center
                gap-3
              "
            >

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#E5F6F4]
                  text-[#087F8C]
                "
              >
                <HeartHandshake
                  size={24}
                />
              </div>

              <div>

                <p
                  className="
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.22em]
                    text-[#087F8C]
                  "
                >
                  {hi
                    ? "सहायता सेवा"
                    : "Assistance Service"}
                </p>

                <h1
                  className="
                    text-2xl
                    font-black
                    text-[#14384A]
                    sm:text-3xl
                  "
                >
                  {hi
                    ? "सहायता के लिए आवेदन करें"
                    : "Apply for Assistance"}
                </h1>

              </div>

            </div>

            <p
              className="
                mt-3
                max-w-3xl
                text-sm
                leading-6
                text-[#71848F]
              "
            >
              {hi
                ? "अपनी जानकारी और सहायता की जरूरत के बारे में बताएं। हमारी टीम आपके आवेदन की समीक्षा करेगी।"
                : "Tell us about yourself and the assistance you need. Our team will review your application."}
            </p>

          </div>

          {/* ERROR */}

          {error && (
            <div
              role="alert"
              className="
                mb-6
                rounded-xl
                border
                border-red-200
                bg-red-50
                px-4
                py-3
                text-xs
                font-bold
                leading-5
                text-red-700
              "
            >
              {error}
            </div>
          )}

          {/* =================================================
              FORM
          ================================================== */}

          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-6"
          >

            {/* =================================================
                PERSONAL
            ================================================== */}

            <section
              className="
                rounded-[24px]
                border
                border-[#DCE9E9]
                bg-white
                p-5
                shadow-sm
                sm:p-7
              "
            >

              <SectionTitle
                number="01"
                icon={
                  <UserRound
                    size={19}
                  />
                }
                title={
                  hi
                    ? "आपकी जानकारी"
                    : "Your Information"
                }
              />

              <div
                className="
                  grid
                  gap-5
                  sm:grid-cols-2
                  lg:grid-cols-3
                "
              >

                <InputField
                  id="fullName"
                  label={
                    hi
                      ? "पूरा नाम"
                      : "Full Name"
                  }
                  value={
                    form.fullName
                  }
                  onChange={(value) =>
                    updateField(
                      "fullName",
                      value
                    )
                  }
                  required
                />

                <InputField
                  id="email"
                  type="email"
                  label={
                    hi
                      ? "ईमेल"
                      : "Email"
                  }
                  value={
                    form.email
                  }
                  onChange={(value) =>
                    updateField(
                      "email",
                      value
                    )
                  }
                  required
                />

                <InputField
                  id="phone"
                  type="tel"
                  label={
                    hi
                      ? "मोबाइल नंबर"
                      : "Mobile Number"
                  }
                  value={
                    form.phone
                  }
                  onChange={(value) =>
                    updateField(
                      "phone",
                      value
                    )
                  }
                  required
                  maxLength={10}
                />

                <InputField
                  id="dateOfBirth"
                  type="date"
                  label={
                    hi
                      ? "जन्म तिथि"
                      : "Date of Birth"
                  }
                  value={
                    form.dateOfBirth
                  }
                  onChange={(value) =>
                    updateField(
                      "dateOfBirth",
                      value
                    )
                  }
                />

                <SelectField
                  id="gender"
                  label={
                    hi
                      ? "लिंग"
                      : "Gender"
                  }
                  value={
                    form.gender
                  }
                  onChange={(value) =>
                    updateField(
                      "gender",
                      value
                    )
                  }
                  options={[
                    [
                      "Male",
                      hi
                        ? "पुरुष"
                        : "Male",
                    ],
                    [
                      "Female",
                      hi
                        ? "महिला"
                        : "Female",
                    ],
                    [
                      "Other",
                      hi
                        ? "अन्य"
                        : "Other",
                    ],
                  ]}
                />

              </div>

            </section>

            {/* =================================================
                DISABILITY
            ================================================== */}

            <section
              className="
                rounded-[24px]
                border
                border-[#DCE9E9]
                bg-white
                p-5
                shadow-sm
                sm:p-7
              "
            >

              <SectionTitle
                number="02"
                icon={
                  <Accessibility
                    size={19}
                  />
                }
                title={
                  hi
                    ? "दिव्यांगता और सहायता"
                    : "Disability & Assistance"
                }
              />

              <div
                className="
                  grid
                  gap-5
                  sm:grid-cols-2
                "
              >

                <SelectField
                  id="disabilityType"
                  label={
                    hi
                      ? "दिव्यांगता का प्रकार"
                      : "Disability Type"
                  }
                  value={
                    form.disabilityType
                  }
                  onChange={(value) =>
                    updateField(
                      "disabilityType",
                      value
                    )
                  }
                  required
                  options={[
                    [
                      "Physical",
                      hi
                        ? "शारीरिक"
                        : "Physical",
                    ],
                    [
                      "Visual",
                      hi
                        ? "दृष्टिबाधित"
                        : "Visual",
                    ],
                    [
                      "Hearing",
                      hi
                        ? "श्रवण"
                        : "Hearing",
                    ],
                    [
                      "Speech",
                      hi
                        ? "वाक्"
                        : "Speech",
                    ],
                    [
                      "Intellectual",
                      hi
                        ? "बौद्धिक"
                        : "Intellectual",
                    ],
                    [
                      "Multiple",
                      hi
                        ? "बहु-दिव्यांगता"
                        : "Multiple",
                    ],
                    [
                      "Other",
                      hi
                        ? "अन्य"
                        : "Other",
                    ],
                  ]}
                />

                <SelectField
                  id="assistanceType"
                  label={
                    hi
                      ? "किस सहायता की जरूरत है?"
                      : "What assistance do you need?"
                  }
                  value={
                    form.assistanceType
                  }
                  onChange={(value) =>
                    updateField(
                      "assistanceType",
                      value
                    )
                  }
                  required
                  options={[
                    [
                      "Education",
                      hi
                        ? "शिक्षा"
                        : "Education",
                    ],
                    [
                      "Medical",
                      hi
                        ? "चिकित्सा सहायता"
                        : "Medical Assistance",
                    ],
                    [
                      "Assistive Device",
                      hi
                        ? "सहायक उपकरण"
                        : "Assistive Device",
                    ],
                    [
                      "Livelihood",
                      hi
                        ? "रोजगार / आजीविका"
                        : "Livelihood",
                    ],
                    [
                      "Financial",
                      hi
                        ? "आर्थिक सहायता"
                        : "Financial Assistance",
                    ],
                    [
                      "Other",
                      hi
                        ? "अन्य"
                        : "Other",
                    ],
                  ]}
                />

                <InputField
                  id="disabilityPercentage"
                  type="number"
                  label={
                    hi
                      ? "दिव्यांगता प्रतिशत"
                      : "Disability Percentage"
                  }
                  value={
                    form.disabilityPercentage
                  }
                  onChange={(value) =>
                    updateField(
                      "disabilityPercentage",
                      value
                    )
                  }
                  placeholder="0 - 100"
                  maxLength={3}
                />

              </div>

              <div className="mt-5">

                <label
                  htmlFor="description"
                  className="
                    mb-1.5
                    block
                    text-[11px]
                    font-black
                    text-[#536875]
                  "
                >
                  {hi
                    ? "आपको किस प्रकार की मदद चाहिए?"
                    : "How can we help you?"}

                  <span className="ml-1 text-red-500">
                    *
                  </span>
                </label>

                <textarea
                  id="description"
                  required
                  rows={5}
                  value={
                    form.description
                  }
                  onChange={(e) =>
                    updateField(
                      "description",
                      e.target.value
                    )
                  }
                  placeholder={
                    hi
                      ? "अपनी जरूरत को सरल शब्दों में बताएं..."
                      : "Describe your requirement in simple words..."
                  }
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-[#D8E5E8]
                    bg-[#FBFDFD]
                    px-4
                    py-3
                    text-sm
                    outline-none
                    placeholder:text-[#A7B4BA]
                    focus:border-[#087F8C]
                    focus:ring-4
                    focus:ring-[#087F8C]/10
                  "
                />

              </div>

            </section>

            {/* =================================================
                ADDRESS
            ================================================== */}

            <section
              className="
                rounded-[24px]
                border
                border-[#DCE9E9]
                bg-white
                p-5
                shadow-sm
                sm:p-7
              "
            >

              <SectionTitle
                number="03"
                icon={
                  <MapPin
                    size={19}
                  />
                }
                title={
                  hi
                    ? "आपका पता"
                    : "Your Address"
                }
              />

              <div
                className="
                  grid
                  gap-5
                  sm:grid-cols-2
                  lg:grid-cols-3
                "
              >

                <div
                  className="
                    sm:col-span-2
                    lg:col-span-3
                  "
                >

                  <label
                    htmlFor="address"
                    className="
                      mb-1.5
                      block
                      text-[11px]
                      font-black
                      text-[#536875]
                    "
                  >
                    {hi
                      ? "पूरा पता"
                      : "Full Address"}

                    <span className="ml-1 text-red-500">
                      *
                    </span>
                  </label>

                  <textarea
                    id="address"
                    required
                    rows={3}
                    value={
                      form.address
                    }
                    onChange={(e) =>
                      updateField(
                        "address",
                        e.target.value
                      )
                    }
                    placeholder={
                      hi
                        ? "घर / मोहल्ला / सड़क"
                        : "House / locality / street"
                    }
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-[#D8E5E8]
                      bg-[#FBFDFD]
                      px-4
                      py-3
                      text-sm
                      outline-none
                      placeholder:text-[#A7B4BA]
                      focus:border-[#087F8C]
                      focus:ring-4
                      focus:ring-[#087F8C]/10
                    "
                  />

                </div>

                <InputField
                  id="village"
                  label={
                    hi
                      ? "गाँव / शहर"
                      : "Village / City"
                  }
                  value={
                    form.village
                  }
                  onChange={(value) =>
                    updateField(
                      "village",
                      value
                    )
                  }
                  required
                />

                <InputField
                  id="district"
                  label={
                    hi
                      ? "जिला"
                      : "District"
                  }
                  value={
                    form.district
                  }
                  onChange={(value) =>
                    updateField(
                      "district",
                      value
                    )
                  }
                  required
                />

                <InputField
                  id="state"
                  label={
                    hi
                      ? "राज्य"
                      : "State"
                  }
                  value={
                    form.state
                  }
                  onChange={(value) =>
                    updateField(
                      "state",
                      value
                    )
                  }
                  required
                />

                <InputField
                  id="pincode"
                  type="tel"
                  label={
                    hi
                      ? "पिन कोड"
                      : "PIN Code"
                  }
                  value={
                    form.pincode
                  }
                  onChange={(value) =>
                    updateField(
                      "pincode",
                      value
                    )
                  }
                  placeholder="000000"
                  required
                  maxLength={6}
                />

              </div>

            </section>

            {/* =================================================
                SUBMIT
            ================================================== */}

            <section
              className="
                rounded-[24px]
                border
                border-[#DCE9E9]
                bg-white
                p-5
                shadow-sm
                sm:p-6
              "
            >

              <div
                className="
                  flex
                  flex-col
                  gap-5
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >

                <div
                  className="
                    flex
                    items-start
                    gap-3
                  "
                >

                  <ShieldCheck
                    size={21}
                    className="
                      mt-0.5
                      shrink-0
                      text-[#087F8C]
                    "
                  />

                  <div>

                    <p
                      className="
                        text-[11px]
                        font-bold
                        leading-5
                        text-[#536875]
                      "
                    >
                      {hi
                        ? "आपकी जानकारी सुरक्षित रखी जाएगी।"
                        : "Your information will be handled securely."}
                    </p>

                    <p
                      className="
                        mt-1
                        text-[9px]
                        leading-4
                        text-[#91A0A8]
                      "
                    >
                      {hi
                        ? `Source: ${source} • ID: ${visitorId}`
                        : `Source: ${source} • ID: ${visitorId}`}
                    </p>

                  </div>

                </div>

                <button
                  type="submit"
                  disabled={
                    loading ||
                    !visitorId
                  }
                  className="
                    inline-flex
                    h-12
                    shrink-0
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#087F8C]
                    px-7
                    text-sm
                    font-black
                    text-white
                    shadow-lg
                    transition
                    hover:bg-[#066F79]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >

                  {loading
                    ? hi
                      ? "आवेदन भेजा जा रहा है..."
                      : "Submitting..."
                    : hi
                      ? "आवेदन भेजें"
                      : "Submit Application"}

                  {!loading && (
                    <ArrowRight
                      size={17}
                    />
                  )}

                </button>

              </div>

            </section>

          </form>

        </div>

      </section>

      {/* FOOTER */}

      <footer
        className="
          border-t
          border-[#DCE9E9]
          bg-white
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            gap-2
            px-4
            py-5
            text-[9px]
            text-[#91A0A8]
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:px-6
            lg:px-8
          "
        >

          <span>
            © {new Date().getFullYear()} Anand Jivan Foundation Trust
          </span>

          <span>
            {hi
              ? "सम्मान • सहायता • अवसर"
              : "Dignity • Support • Opportunity"}
          </span>

        </div>

      </footer>

    </main>
  );
}

/*
 * ============================================================
 * SECTION TITLE
 * ============================================================
 */

function SectionTitle({
  number,
  icon,
  title,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div
      className="
        mb-6
        flex
        items-center
        gap-3
      "
    >

      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-[#E7F6F5]
          text-[#087F8C]
        "
      >
        {icon}
      </div>

      <div>

        <p
          className="
            text-[9px]
            font-black
            uppercase
            tracking-[0.18em]
            text-[#087F8C]
          "
        >
          {number}
        </p>

        <h2
          className="
            text-lg
            font-black
          "
        >
          {title}
        </h2>

      </div>

    </div>
  );
}

/*
 * ============================================================
 * INPUT
 * ============================================================
 */

function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (
    value: string
  ) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div>

      <label
        htmlFor={id}
        className="
          mb-1.5
          block
          text-[11px]
          font-black
          text-[#536875]
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <input
        id={id}
        type={type}
        required={required}
        maxLength={maxLength}
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
        placeholder={
          placeholder
        }
        className="
          h-11
          w-full
          rounded-xl
          border
          border-[#D8E5E8]
          bg-[#FBFDFD]
          px-3.5
          text-sm
          outline-none
          transition
          placeholder:text-[#A7B4BA]
          focus:border-[#087F8C]
          focus:ring-4
          focus:ring-[#087F8C]/10
        "
      />

    </div>
  );
}

/*
 * ============================================================
 * SELECT
 * ============================================================
 */

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (
    value: string
  ) => void;
  options: [string, string][];
  required?: boolean;
}) {
  return (
    <div>

      <label
        htmlFor={id}
        className="
          mb-1.5
          block
          text-[11px]
          font-black
          text-[#536875]
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <select
        id={id}
        required={required}
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
        className="
          h-11
          w-full
          rounded-xl
          border
          border-[#D8E5E8]
          bg-[#FBFDFD]
          px-3.5
          text-sm
          outline-none
          focus:border-[#087F8C]
          focus:ring-4
          focus:ring-[#087F8C]/10
        "
      >

        <option value="">
          Select
        </option>

        {options.map(
          ([value, label]) => (
            <option
              key={value}
              value={value}
            >
              {label}
            </option>
          )
        )}

      </select>

    </div>
  );
}