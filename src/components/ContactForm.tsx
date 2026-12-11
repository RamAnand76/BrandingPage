
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getLeadSource, LEAD_SENT_KEY } from "@/lib/track";
import { solutions } from "@/lib/solutions";
import { SuccessAnimation } from "./SuccessAnimation";
import { toast } from "@/components/ui/use-toast";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
  service: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
});

// Solutions first (what ads point to), then the services from the home page's service list.
const SERVICE_OPTIONS = [
  ...solutions.map((s) => s.title),
  "Web & Mobile",
  "AI & Automation",
  "Cybersecurity",
  "Product Engineering",
  "Graphic Design",
  "Motion Graphics",
  "NextGen Commercials",
  "Something else",
];
const BUDGETS_INR = ["Under ₹1L", "₹1–3L", "₹3–8L", "₹8L+", "Not sure yet"];
const BUDGETS_USD = ["Under $2k", "$2–5k", "$5–15k", "$15k+", "Not sure yet"];
const TIMELINES = ["As soon as possible", "1–3 months", "3+ months", "Just exploring"];

const inIndia = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz === "Asia/Kolkata" || tz === "Asia/Calcutta" || navigator.language.endsWith("-IN");
  } catch {
    return false;
  }
};

const fieldClass =
  "bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3275F8]/50 focus:ring-[#3275F8]/50 rounded-md";
const selectClass = `w-full h-11 px-3 text-sm ${fieldClass} focus:outline-none focus:ring-1`;

export function ContactForm({
  onSuccess,
  service,
}: {
  onSuccess?: () => void;
  /** Pre-selected service, e.g. from a Solutions "Get a quote" button */
  service?: string;
}) {
  const router = useRouter();
  const [budgets] = useState(() => (inIndia() ? BUDGETS_INR : BUDGETS_USD));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      service: service ?? "",
      budget: "",
      timeline: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          subject: `New lead: ${values.service || "General enquiry"}`,
          ...values,
          ...getLeadSource(),
          access_key: "f87b9d51-a7d7-4517-ad85-10aa3e61da99",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setIsSubmitted(true);
      try {
        sessionStorage.setItem(LEAD_SENT_KEY, JSON.stringify({ service: values.service || "", budget: values.budget || "" }));
      } catch {
        /* conversion just won't be counted */
      }

      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        }
        router.push("/thank-you");
        // Reset form and submitted state after modal closes
        setTimeout(() => {
          form.reset();
          setIsSubmitted(false);
        }, 500);
      }, 1800); // Wait for animation to mostly complete

    } catch (error: any) {
      console.error('Failed to send email:', error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error.message || "Could not send your message. Please try again later.",
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  if (isSubmitted) {
    return <SuccessAnimation />;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <motion.div custom={0} initial="hidden" animate="visible" variants={fieldVariants}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs md:text-sm uppercase tracking-wider text-white/70">Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} className="bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3275F8]/50 focus:ring-[#3275F8]/50 rounded-md py-5" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div custom={1} initial="hidden" animate="visible" variants={fieldVariants}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs md:text-sm uppercase tracking-wider text-white/70">Email Address</FormLabel>
                <FormControl>
                  <Input
                    placeholder="john.doe@example.com"
                    {...field}
                    className="bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3275F8]/50 focus:ring-[#3275F8]/50 rounded-md py-5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div custom={2} initial="hidden" animate="visible" variants={fieldVariants} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(
            [
              ["service", "Service", SERVICE_OPTIONS],
              ["budget", "Budget", budgets],
              ["timeline", "Timeline", TIMELINES],
            ] as const
          ).map(([name, label, options]) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem className={name === "service" ? "sm:col-span-2" : undefined}>
                  <FormLabel className="text-xs md:text-sm uppercase tracking-wider text-white/70">{label}</FormLabel>
                  <FormControl>
                    <select {...field} className={selectClass}>
                      <option value="">Choose</option>
                      {options.map((o) => (
                        <option key={o} value={o} className="bg-[#0b0b0f]">
                          {o}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                </FormItem>
              )}
            />
          ))}
        </motion.div>

        <motion.div custom={3} initial="hidden" animate="visible" variants={fieldVariants}>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs md:text-sm uppercase tracking-wider text-white/70">Your Message</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your project..."
                    {...field}
                    className="bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3275F8]/50 focus:ring-[#3275F8]/50 rounded-md min-h-[140px]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div custom={4} initial="hidden" animate="visible" variants={fieldVariants}>
          <Button type="submit" disabled={isSubmitting} className="w-full py-5 rounded-md bg-[#3275F8] text-white font-semibold uppercase tracking-[0.12em] text-sm md:text-base hover:bg-[#3275F8]/85 hover:shadow-[0_0_15px_rgba(50,117,248,0.3)] transition-all">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </Button>
        </motion.div>
      </form>
    </Form>
  );
}
