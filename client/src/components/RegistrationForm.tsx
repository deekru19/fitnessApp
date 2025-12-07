import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { SiGoogle } from "react-icons/si";

interface RegistrationFormProps {
  onSubmit: (data: { name: string; email: string; team: string }) => void;
  onGoogleConnect: () => void;
  isConnecting?: boolean;
  isConnected?: boolean;
  teams?: string[];
}

export default function RegistrationForm({
  onSubmit,
  onGoogleConnect,
  isConnecting = false,
  isConnected = false,
  teams = ["Engineering", "Marketing", "Sales", "Operations", "HR", "Finance", "Design", "Product"],
}: RegistrationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [team, setTeam] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validateForm = () => {
    const newErrors: { name?: string; email?: string } = {};
    
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({ name, email, team });
    }
  };

  if (isConnected) {
    return (
      <Card className="max-w-lg mx-auto" data-testid="card-registration-success">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-chart-2/10 text-chart-2 mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">You're All Set!</h3>
            <p className="text-muted-foreground">
              Your Google Fit account is connected. Your steps will be synced automatically every day.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-lg mx-auto" data-testid="card-registration">
      <CardHeader>
        <CardTitle>Join the Challenge</CardTitle>
        <CardDescription>
          Register and connect your Google Fit account to start tracking your steps
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={errors.name ? "border-destructive" : ""}
                data-testid="input-name"
              />
              {errors.name && (
                <p className="text-sm text-destructive" data-testid="error-name">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Work Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={errors.email ? "border-destructive" : ""}
                data-testid="input-email"
              />
              {errors.email && (
                <p className="text-sm text-destructive" data-testid="error-email">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="team">Team / Department (Optional)</Label>
            <Select value={team} onValueChange={setTeam}>
              <SelectTrigger id="team" data-testid="select-team">
                <SelectValue placeholder="Select your team" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="pt-4">
            <Button
              type="button"
              size="lg"
              className="w-full gap-3"
              onClick={() => {
                if (validateForm()) {
                  onSubmit({ name, email, team });
                  onGoogleConnect();
                }
              }}
              disabled={isConnecting}
              data-testid="button-google-connect"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <SiGoogle className="w-5 h-5" />
                  Connect with Google Fit
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
