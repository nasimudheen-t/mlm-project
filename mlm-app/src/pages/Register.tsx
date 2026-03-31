import { useState } from "react";
import RegisterHeader from "../components/Register-components/RegisterHeader";
import RegisterHero from "../components/Register-components/RegisterHero";
import RegisterForm from "../components/Register-components/RegisterForm";
import RegisterFooter from "../components/Register-components/RegisterFooter";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Registration data:", formData);
  };

  return (
    <div className="min-h-screen p-6 text-white">
      {/* Header */}
      <RegisterHeader />

      {/* Register Container */}
      <div className="max-w-md mx-auto">
        {/* Hero Section */}
        <RegisterHero />

        {/* Registration Form */}
        <RegisterForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      </div>

      {/* Footer */}
      <RegisterFooter />
    </div>
  );
}
