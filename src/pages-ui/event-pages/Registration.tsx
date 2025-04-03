"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

// Add a prop for the UUID
interface RegistrationFormProps {
  uuid: string;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ uuid }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    countryCode: "+1",
    joinWhatsApp: true,
  });
  const [feedback, setFeedback] = useState("");
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [formHeight, setFormHeight] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const countryCodes = [
    { code: "+1", label: "United States" },
    { code: "+91", label: "India" },
    { code: "+44", label: "United Kingdom" },
    { code: "+61", label: "Australia" },
    { code: "+81", label: "Japan" },
  ];

  useEffect(() => {
    const updateHeight = () => {
      if (formRef.current) {
        setFormHeight(formRef.current.offsetHeight);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const finalValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData({ ...formData, [name]: finalValue });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("Submitting...");
    setShowWhatsAppLink(false);

    if (formData.joinWhatsApp) {
      window.open(
        "https://rktdallas.live/JoinWhatsApp/RKTInspirations",
        "_blank"
      );
    }

    const formattedPhone = `${formData.countryCode}${formData.phone}`;

    const payload = {
      // Use the passed UUID instead of the hardcoded one
      eventUuid: uuid,
      contactInformation: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formattedPhone,
        city: formData.city,
      },
    };

    try {
      const response = await fetch(
        "https://api.jkyog.org/api/event-registration/create-event-registration",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setFeedback("Thank you! Your submission has been received!");
        setShowWhatsAppLink(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          city: "",
          countryCode: "+1",
          joinWhatsApp: true,
        });
      } else {
        const error = await response.json();
        setFeedback(error.message || "Registration failed. Please try again.");
      }
    } catch {
      setFeedback("An error occurred. Please try again later.");
    }
  };

  return (
    <section
      className="py-12 px-8 bg-primary shadow-xl rounded-bl-3xl rounded-br-3xl"
      id="register"
    >
      <div className="flex flex-col items-center justify-center w-full max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-10 text-center">
          Register Now
        </h1>

        <div className="flex flex-col md:flex-row w-full gap-20">
          {/* Form Column */}
          <div className="w-full md:w-1/2">
            <form className="space-y-6" onSubmit={handleSubmit} ref={formRef}>
              {/* First Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="firstName" className="text-white font-semibold">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
                  placeholder="Enter First Name"
                  required
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="lastName" className="text-white font-semibold">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
                  placeholder="Enter Last Name"
                  required
                />
              </div>

              {/* Email */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-white font-semibold">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
                  placeholder="Enter Email Address"
                  required
                />
              </div>

              {/* City */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="city" className="text-white font-semibold">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
                  placeholder="Enter City"
                  required
                />
              </div>

              {/* Country Code & Phone */}
              <div className="flex flex-col space-y-2">
                <div className="flex justify-between">
                  <label
                    htmlFor="countryCode"
                    className="text-white font-semibold"
                  >
                    Country Code
                  </label>
                  <label htmlFor="phone" className="text-white font-semibold">
                    Phone Number
                  </label>
                </div>
                <div className="flex space-x-2">
                  <select
                    id="countryCode"
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="w-2/5 border rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
                    required
                  >
                    {countryCodes.map((code) => (
                      <option key={code.code} value={code.code}>
                        {code.code} ({code.label})
                      </option>
                    ))}
                  </select>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    pattern="[0-9]{10}"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-3/5 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
                    placeholder="Enter Phone Number"
                    required
                    title="Enter a valid 10-digit phone number"
                  />
                </div>
              </div>

              {/* Join WhatsApp */}
              <div className="flex items-center mt-4">
                <input
                  type="checkbox"
                  id="joinWhatsApp"
                  name="joinWhatsApp"
                  checked={formData.joinWhatsApp}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="joinWhatsApp" className="text-sm text-white">
                  <strong>Join RKT WhatsApp Inspirations</strong>
                </label>
              </div>
              <div className="text-md text-white mb-4">
                <p>
                  Please uncheck if you are already a part of RKT Inspiration
                  WhatsApp
                </p>
                <p className="mt-2">
                  I acknowledge the
                  <a
                    href="https://www.radhakrishnatemple.net/terms-and-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primaryDark hover:underline"
                  >
                    {" "}
                    Terms & Conditions
                  </a>
                </p>
              </div>
              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-primaryDark text-white font-semibold rounded-full py-4 text-lg hover:opacity-90 transition"
                >
                  Submit
                </button>
              </div>
            </form>

            {/* Feedback Message */}
            {feedback && (
              <p className="mt-4 text-center text-xl text-green-100 font-semibold">
                {feedback}
              </p>
            )}
            {showWhatsAppLink && (
              <div className="mt-2 text-center">
                <a
                  href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-100 hover:underline font-semibold"
                >
                  <FontAwesomeIcon
                    icon={faWhatsapp}
                    size="xl"
                    className="mx-2 text-green-300"
                  />
                  Click here to join WhatsApp
                </a>
              </div>
            )}
          </div>

          {/* Image Column */}
          <div className="hidden md:block md:w-1/2">
            <div className="w-full h-full flex items-center justify-center">
              <Image
                src={
                  process.env.NEXT_PUBLIC_IMAGE_URL +
                  `/images/description-section-2.JPG`
                }
                alt="Event Registration"
                className="max-w-full max-h-full object-contain rounded-xl shadow-lg"
                width={500}
                height={700}
                objectFit="cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
