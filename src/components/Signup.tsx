import RivetSignup from "@/components/rivet/RivetSignup";
import { RIVET_THEME_CSS } from "@/components/rivet/rivetTheme";

// The signup section (home page and /follow): the Rivet fan signup widget,
// managed in the Rivet dashboard and restyled to the original form by
// src/components/rivet/rivetTheme.ts. Rivet serves the consent fine print
// (TCPA disclosure and policy links) itself; it is never hidden or reworded
// here. The section keeps its own "Sign Up" heading, so Rivet's stays hidden.
export const RIVET_SIGNUP_WIDGET_ID = "ac28acda-215d-42a3-9ed1-bc6b0611e5e7";

export default function Signup() {
  return (
    <section
      aria-label="Sign up for updates"
      className="px-6 md:px-10 py-20 md:py-32"
      style={{ backgroundColor: "var(--color-black)" }}
    >
      <div className="max-w-[520px] mx-auto">
        <h2
          className="font-[family-name:var(--font-display)] text-2xl md:text-4xl uppercase tracking-[0.2em] text-center mb-12 md:mb-16"
          style={{ color: "var(--color-cream)" }}
        >
          Sign Up
        </h2>
        <RivetSignup
          widgetId={RIVET_SIGNUP_WIDGET_ID}
          theme={RIVET_THEME_CSS}
          labels="sr-only"
          header="hidden"
          placeholders={{
            first_name: "First Name",
            last_name: "Last Name",
            email: "Email",
            phone: "555-555-5555",
            zip: "Zip Code",
            country: "Country",
          }}
          requiredMark=""
          loadingClassName="min-h-[620px] md:min-h-[520px]"
          fallbackClassName="font-[family-name:var(--font-body)] text-center text-[var(--color-cream)] opacity-75"
        />
      </div>
    </section>
  );
}
