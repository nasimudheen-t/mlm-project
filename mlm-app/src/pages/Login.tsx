import { useState } from "react";
import LoginHeader from "../components/Login-components/LoginHeader";
import LoginHero from "../components/Login-components/LoginHero";
import LoginMethodToggle from "../components/Login-components/LoginMethodToggle";
import LoginForm from "../components/Login-components/LoginForm";
import LoginFooter from "../components/Login-components/LoginFooter";

export default function Login() {
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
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
    // Handle login logic here
    console.log("Login data:", formData);
  };

  return (
    <div className="min-h-screen p-6 text-white">
      {/* Header */}
      <LoginHeader />

      {/* Login Container */}
      <div className="max-w-md mx-auto">
        {/* Hero Section */}
        <LoginHero />

        {/* Login Method Toggle */}
        <LoginMethodToggle
          loginMethod={loginMethod}
          setLoginMethod={setLoginMethod}
        />

        {/* Login Form */}
        <LoginForm
          loginMethod={loginMethod}
          setLoginMethod={setLoginMethod}
          formData={formData}
          setFormData={setFormData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      </div>

      {/* Footer */}
      <LoginFooter />
    </div>
  );
}
