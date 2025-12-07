import { useState } from "react";
import RegistrationForm from "../RegistrationForm";

export default function RegistrationFormExample() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleSubmit = (data: { name: string; email: string; team: string }) => {
    console.log("Form submitted:", data);
  };

  const handleGoogleConnect = () => {
    setIsConnecting(true);
    console.log("Google Fit connection triggered");
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 2000);
  };

  return (
    <div className="p-4">
      <RegistrationForm
        onSubmit={handleSubmit}
        onGoogleConnect={handleGoogleConnect}
        isConnecting={isConnecting}
        isConnected={isConnected}
      />
    </div>
  );
}
