import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";
import { mobileService } from "../../components/services/mobileService";

const service = mobileService(
  "android-development",
  [
    ["Kotlin and Jetpack Compose", "Create native Android screens with adaptive layouts, predictable back navigation and support for different screen sizes.", "android"],
    ["Material Design components", "Prototype accessible touch targets, navigation bars and form controls in Figma before implementation.", "figma"],
    ["Offline data sync", "Store pending edits locally and synchronise with a PostgreSQL-backed API when connectivity returns, with clear conflict handling.", "postgresql"],
    ["Notifications and crash reports", "Configure Firebase messaging and Crashlytics to handle order updates and investigate failures by device and app version.", "firebase"],
    ["Google Play release", "Prepare signed app bundles, store listing assets and a staged rollout plan for your Google Play account.", "google"],
    ["Build checks", "Run automated tests in GitHub Actions before sharing release candidates with your Android testers.", "github"],
  ],
  [
    ["Delivery app", "Help drivers navigate assigned stops and save proof of delivery when coverage drops."],
    ["Inventory scanner", "Let warehouse staff scan products, check quantities and flag stock discrepancies."],
    ["Customer ordering app", "Show available products, order progress and repeat purchase options on Android phones."],
  ],
  ["Which Android devices will you test?", "We agree a device and OS list based on your audience, including lower-memory phones where relevant. We test critical workflows on those configurations before release."],
  ["Can an Android field app work with patchy connectivity?", "Identify which tasks must work offline, such as saving a delivery note. Plan local storage, a visible sync status and a rule for conflicting changes when the connection returns."],
  ["What should we check before releasing an Android update?", "Test an upgrade from the previous version with existing user data. Check permissions, notifications and the main workflow on representative devices before expanding the rollout."],
);

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}
