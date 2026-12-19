"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { DeliveryDetails } from "@/types/cart";

const accraDestinations = [
  "Airport Residential Area",
  "Achimota",
  "Adenta",
  "Abelemkpe",
  "Cantonments",
  "Dansoman",
  "Dzorwulu",
  "East Legon",
  "Gbawe",
  "Labone",
  "Madina",
  "McCarthy Hill",
  "Nungua",
  "Osu",
  "Spintex",
  "Teshie",
  "Tesano",
  "Weija",
];

type Props = {
  onSubmit: (details: DeliveryDetails) => void;
  children: ReactNode;
};

const fieldClassName =
  "mt-1.5 min-h-11 w-full rounded-none border border-[#dedede] bg-white px-3 text-sm text-[#333] outline-none transition-colors placeholder:text-[#999] focus:border-[#777] focus:ring-1 focus:ring-[#777]";

export default function DeliveryDetailsForm({ onSubmit, children }: Props) {
  const [details, setDetails] = useState<DeliveryDetails>({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
  });

  const updateField = (field: keyof DeliveryDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(details);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-[#292929]">Delivery details</h2>
        <p className="mt-1 text-xs leading-5 text-[#777]">Enter your contact information and choose your delivery area in Accra.</p>
      </div>

      <div>
        <label htmlFor="fullName" className="text-xs font-medium text-[#555]">Full name</label>
        <input id="fullName" name="fullName" autoComplete="name" required value={details.fullName} onChange={(event) => updateField("fullName", event.target.value)} placeholder="Enter your full name" className={fieldClassName} />
      </div>

      <div>
        <label htmlFor="email" className="text-xs font-medium text-[#555]">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required value={details.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@example.com" className={fieldClassName} />
      </div>

      <div>
        <label htmlFor="phone" className="text-xs font-medium text-[#555]">Phone number</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required value={details.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="e.g. 024 123 4567" className={fieldClassName} />
      </div>

      <div>
        <label htmlFor="destination" className="text-xs font-medium text-[#555]">Delivery destination in Accra</label>
        <select id="destination" name="destination" required value={details.destination} onChange={(event) => updateField("destination", event.target.value)} className={`${fieldClassName} appearance-none`}>
          <option value="" disabled>Select your delivery area</option>
          {accraDestinations.map((destination) => <option key={destination} value={destination}>{destination}</option>)}
        </select>
      </div>

      {children}
    </form>
  );
}
