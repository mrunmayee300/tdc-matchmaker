import { Badge } from "@/components/ui/badge";
import { ProfileAvatar } from "@/components/ui/profile-avatar";
import { Progress } from "@/components/ui/progress";
import { calculateAge } from "@/lib/utils";
import type { Customer } from "@/types";
import { calculateProfileCompleteness } from "@/services/matching-engine";

export function ProfileCard({ customer }: { customer: Customer }) {
  const completeness = calculateProfileCompleteness(customer);
  const age = calculateAge(customer.dob);

  const fields = [
    { label: "Email", value: customer.email },
    { label: "Phone", value: customer.phone },
    { label: "DOB", value: customer.dob },
    { label: "Height", value: `${customer.height} cm` },
    { label: "College", value: customer.college },
    { label: "Degree", value: customer.degree },
    { label: "Income", value: `₹${(customer.income / 100000).toFixed(1)}L` },
    { label: "Company", value: customer.company },
    { label: "Designation", value: customer.designation },
    { label: "Marital Status", value: customer.maritalStatus },
    { label: "Languages", value: customer.languages.join(", ") },
    { label: "Siblings", value: String(customer.siblings) },
    { label: "Religion", value: customer.religion },
    { label: "Caste", value: customer.caste },
    { label: "Want Kids", value: customer.wantKids },
    { label: "Relocate", value: customer.openToRelocate ? "Yes" : "No" },
    { label: "Pets", value: customer.openToPets ? "Yes" : "No" },
    { label: "Lifestyle", value: customer.lifestyle },
    { label: "Diet", value: customer.diet },
    { label: "Smoking", value: customer.smoking },
    { label: "Drinking", value: customer.drinking },
    { label: "Hobbies", value: customer.hobbies.join(", ") },
    { label: "Family Values", value: customer.familyValues },
    { label: "Career Ambition", value: customer.careerAmbition },
    { label: "Personality", value: customer.personalityType },
  ];

  return (
    <div className="rounded-xl border border-[#1a2744]/10 bg-white overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a2744] to-[#243456] p-6 text-[#faf8f5]">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <ProfileAvatar
            firstName={customer.firstName}
            lastName={customer.lastName}
            id={customer.id}
            size="lg"
            showRing
          />
          <div className="flex-1">
            <h2 className="font-serif text-2xl font-semibold">
              {customer.firstName} {customer.lastName}
            </h2>
            <p className="text-white/70 text-sm mt-1">
              {age} · {customer.gender} · {customer.city}, {customer.country}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant="gold">{customer.status}</Badge>
              <Badge variant="default">{customer.journeyStage}</Badge>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs mb-1">
            <span>Profile Strength</span>
            <span className="text-[#c9a227] font-medium">{completeness}%</span>
          </div>
          <Progress value={completeness} className="h-1.5" />
        </div>
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
        {fields.map((f) => (
          <div key={f.label}>
            <p className="text-xs text-[#1a2744]/50 uppercase tracking-wide">{f.label}</p>
            <p className="text-sm text-[#1a2744] mt-0.5">{f.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
