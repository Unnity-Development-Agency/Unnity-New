import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";
import { mobileService } from "../../components/services/mobileService";

const service = mobileService(
  "react-native-development",
  [
    ["Shared React Native screens", "Build reusable lists, forms and navigation for iPhone and Android while respecting each platform’s gestures and controls.", "react"],
    ["TypeScript data models", "Define shared types for API responses and form inputs so mobile screens handle missing fields and errors consistently.", "typescript"],
    ["Push notifications", "Send users to the relevant order or booking from a notification and provide controls for opting out.", "firebase"],
    ["iOS integrations", "Connect iPhone features such as the camera and photo picker with clear permission prompts and fallback screens.", "apple"],
    ["Android device support", "Check back navigation, screen sizes and background behaviour on the Android devices your customers use.", "android"],
    ["Release automation", "Set up repeatable build checks in GitHub Actions and document separate signing and distribution steps for both stores.", "github"],
  ],
  [
    ["Shopping app", "Share product browsing and checkout screens across platforms while keeping native payment flows separate."],
    ["Booking app", "Let customers choose appointments, receive reminders and manage changes on either platform."],
    ["Field service app", "Give technicians a shared job list with native photo capture and upload status."],
  ],
  ["Can we share all the code between iOS and Android?", "Most screens and business rules can be shared. Device permissions, native SDKs and store releases often need separate implementation and testing."],
  ["When does a React Native feature need native development?", "A specialist device SDK or background task may require platform-specific work. Identify those dependencies early and test the riskiest integration on both platforms before estimating the remaining screens."],
  ["Can both platforms launch on the same day?", "Plan a common release window, with separate time for store submissions, testing and review. A shared codebase still produces two independent releases, so agree how to handle a delay on either store."],
);

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}
