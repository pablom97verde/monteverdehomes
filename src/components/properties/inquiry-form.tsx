"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function InquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setPending(false);
    event.currentTarget.reset();
    toast.success(`Request sent for ${propertyTitle}`);
  }

  return (
    <div className="sticky top-32 border border-outline-variant/10 bg-white p-8 dark:bg-charcoal-black lg:p-10">
      <h3 className="mb-2 font-headline-md text-headline-md">Schedule a Private Tour</h3>
      <p className="mb-8 font-body-md text-body-md text-on-surface-variant">Connect with our dedicated estate specialists for a confidential viewing.</p>
      <form className="space-y-6" onSubmit={onSubmit}>
        <div className="space-y-1">
          <Label>Full Name</Label>
          <Input placeholder="E.g. Alexander Sterling" required />
        </div>
        <div className="space-y-1">
          <Label>Email Address</Label>
          <Input placeholder="alexander@sterling.com" type="email" required />
        </div>
        <div className="space-y-1">
          <Label>Preferred Date</Label>
          <Input type="date" required />
        </div>
        <div className="space-y-1">
          <Label>Message</Label>
          <Textarea placeholder="Special requirements or interests..." rows={3} />
        </div>
        <Button className="w-full py-5" type="submit" disabled={pending}>
          {pending ? "Submitting..." : "Request Information"}
        </Button>
      </form>
      <div className="mt-8 flex items-center justify-between border-t border-outline-variant/10 pt-8">
        <div>
          <span className="block font-label-caps text-label-caps uppercase text-primary dark:text-stucco-white">Marcus Vane</span>
          <span className="block text-xs text-on-surface-variant">Senior Estate Partner</span>
        </div>
        <a className="border border-metallic-gold/30 p-3 text-metallic-gold transition-all hover:bg-metallic-gold hover:text-white" href="tel:+34900000000" aria-label="Call agent">
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
