import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";
import { mobileService } from "../../components/services/mobileService";

const service = mobileService(
  "ios-development",
  [
    ["Swift and SwiftUI development", "Create native iPhone and iPad screens with adaptive layouts, Dynamic Type and VoiceOver support.", "apple"],
    ["iOS design prototypes", "Review navigation, sheets and touch gestures in Figma before implementing the main customer journey.", "figma"],
    ["Account access", "Connect Sign in with Apple to your account system and handle returning users, sign-out and account changes.", "oauth"],
    ["Push notification flows", "Configure notifications through Apple Push Notification service with Firebase messaging where required, including deep links to specific screens.", "firebase"],
    ["API integration", "Test API requests and error responses before connecting account, order and booking data to SwiftUI views.", "postman"],
    ["TestFlight and release builds", "Automate build checks in GitHub Actions, distribute signed test builds and prepare App Store submission materials.", "github"],
  ],
  [
    ["iPhone membership app", "Give members access to benefits, event bookings and account preferences."],
    ["iPad sales catalogue", "Let showroom teams compare products side by side and save customer selections."],
    ["Appointment manager", "Display upcoming visits and let customers reschedule directly from a reminder."],
  ],
  ["Who publishes our iOS app?", "We can prepare the submission under your Apple Developer account. Your team retains ownership and Apple makes the final review decision."],
  ["Can our team try the iPhone app before App Store release?", "Yes. TestFlight lets invited testers install a beta and share feedback. Agree which iPhone or iPad journeys they should exercise and who will review issues before submission."],
  ["What should we prepare for an iOS app estimate?", "Bring the key user journeys, supported device types and a list of integrations. Flag subscriptions, camera access or offline use early because they affect design and testing."],
);

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}
