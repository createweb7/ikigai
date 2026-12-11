import { EnquiryProvider } from "@/components/enquiry/EnquiryContext";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

/** Every public page: header, the page, footer and the floating WhatsApp button. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <EnquiryProvider>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
