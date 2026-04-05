import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/layout/Layout";
import ActsRulesPage from "./pages/ActsRulesPage";
import AdminPanel from "./pages/AdminPanel";
import AdvanceRulingPage from "./pages/AdvanceRulingPage";
import AmendRegistration from "./pages/AmendRegistration";
import AmnestyPage from "./pages/AmnestyPage";
import AppealPage from "./pages/AppealPage";
import AuditTrail from "./pages/AuditTrail";
import BulkUploadPage from "./pages/BulkUploadPage";
import BusinessProfile from "./pages/BusinessProfile";
import CADashboard from "./pages/CADashboard";
import CMP08Page from "./pages/CMP08Page";
import CommunicationCenterPage from "./pages/CommunicationCenterPage";
import Dashboard from "./pages/Dashboard";
import DemandOrdersPage from "./pages/DemandOrdersPage";
import Documents from "./pages/Documents";
import DueDateCalendarPage from "./pages/DueDateCalendarPage";
import EInvoicePage from "./pages/EInvoicePage";
import EInvoiceReportsPage from "./pages/EInvoiceReportsPage";
import EWayBill from "./pages/EWayBill";
import EWayBillReports from "./pages/EWayBillReports";
import FeedbackPage from "./pages/FeedbackPage";
import GSTCompositionPage from "./pages/GSTCompositionPage";
import GSTINGeneratorPage from "./pages/GSTINGeneratorPage";
import GSTINManagement from "./pages/GSTINManagement";
import GSTINVerification from "./pages/GSTINVerification";
import GSTMediaPage from "./pages/GSTMediaPage";
import GSTPractitionerPage from "./pages/GSTPractitionerPage";
import GSTR2APage from "./pages/GSTR2APage";
import GSTR2BPage from "./pages/GSTR2BPage";
import GSTR4Page from "./pages/GSTR4Page";
import GSTR5Page from "./pages/GSTR5Page";
import GSTR6Page from "./pages/GSTR6Page";
import GSTR7Page from "./pages/GSTR7Page";
import GSTR8Page from "./pages/GSTR8Page";
import GSTR9CPage from "./pages/GSTR9CPage";
import GSTR9Page from "./pages/GSTR9Page";
import GSTR10Page from "./pages/GSTR10Page";
import GSTR11Page from "./pages/GSTR11Page";
import GSTRectificationPage from "./pages/GSTRectificationPage";
import GSTTaxCalculator from "./pages/GSTTaxCalculator";
import GrievancePage from "./pages/GrievancePage";
import HSNSearch from "./pages/HSNSearch";
import Help from "./pages/Help";
import Home from "./pages/Home";
import IMSPage from "./pages/IMSPage";
import ISDPage from "./pages/ISDPage";
import ITC04Page from "./pages/ITC04Page";
import ITCManagement from "./pages/ITCManagement";
import InvoiceManagement from "./pages/InvoiceManagement";
import InwardSuppliesPage from "./pages/InwardSuppliesPage";
import KnowYourSupplierPage from "./pages/KnowYourSupplierPage";
import LUTPage from "./pages/LUTPage";
import Ledger from "./pages/Ledger";
import Login from "./pages/Login";
import MatchMismatchPage from "./pages/MatchMismatchPage";
import NewInvoice from "./pages/NewInvoice";
import NilReturnPage from "./pages/NilReturnPage";
import Notices from "./pages/Notices";
import NotificationsPage from "./pages/NotificationsPage";
import OutwardSuppliesPage from "./pages/OutwardSuppliesPage";
import PMT09Page from "./pages/PMT09Page";
import Payment from "./pages/Payment";
import PersonalHearingPage from "./pages/PersonalHearingPage";
import QRMPPage from "./pages/QRMPPage";
import RefundApplication from "./pages/RefundApplication";
import RefundStatusPage from "./pages/RefundStatusPage";
import Register from "./pages/Register";
import Registration from "./pages/Registration";
import RegistrationCancellationPage from "./pages/RegistrationCancellationPage";
import RegistrationCertificatePage from "./pages/RegistrationCertificatePage";
import Reports from "./pages/Reports";
import ReturnsFiling from "./pages/ReturnsFiling";
import SCNReplyPage from "./pages/SCNReplyPage";
import SearchTaxpayer from "./pages/SearchTaxpayer";
import Settings from "./pages/Settings";
import SevaKendraPage from "./pages/SevaKendraPage";
import TDSTCSPage from "./pages/TDSTCSPage";
import TrackApplication from "./pages/TrackApplication";
import UserProfilePage from "./pages/UserProfilePage";
import VoluntaryPaymentPage from "./pages/VoluntaryPaymentPage";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});
const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: Register,
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});
const gstinRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstin",
  component: GSTINManagement,
});
const businessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/business",
  component: BusinessProfile,
});
const returnsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/returns",
  component: ReturnsFiling,
});
const invoicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/invoices",
  component: InvoiceManagement,
});
const newInvoiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/invoices/new",
  component: NewInvoice,
});
const itcRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/itc",
  component: ITCManagement,
});
const paymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment",
  component: Payment,
});
const ledgerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ledger",
  component: Ledger,
});
const noticesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notices",
  component: Notices,
});
const caDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ca-dashboard",
  component: CADashboard,
});
const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search-taxpayer",
  component: SearchTaxpayer,
});
const ewayBillRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/eway-bill",
  component: EWayBill,
});
const registrationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/registration",
  component: Registration,
});
const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: Reports,
});
const documentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/documents",
  component: Documents,
});
const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: NotificationsPage,
});
const auditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/audit-trail",
  component: AuditTrail,
});
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: Settings,
});
const helpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/help",
  component: Help,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPanel,
});
const refundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/refund",
  component: RefundApplication,
});
const trackApplicationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/track-application",
  component: TrackApplication,
});
const amendRegistrationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/amend-registration",
  component: AmendRegistration,
});
const taxCalculatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tax-calculator",
  component: GSTTaxCalculator,
});
const hsnSearchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/hsn-search",
  component: HSNSearch,
});
const imsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ims",
  component: IMSPage,
});
const gstr9cRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr9c",
  component: GSTR9CPage,
});
const compositionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/composition",
  component: GSTCompositionPage,
});
const lutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lut",
  component: LUTPage,
});
const advanceRulingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/advance-ruling",
  component: AdvanceRulingPage,
});
const bulkUploadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bulk-upload",
  component: BulkUploadPage,
});
const ewayBillReportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/eway-bill-reports",
  component: EWayBillReports,
});
const rectificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/rectification",
  component: GSTRectificationPage,
});
const demandOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/demand-orders",
  component: DemandOrdersPage,
});
const personalHearingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/personal-hearing",
  component: PersonalHearingPage,
});
const communicationCenterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/communication-center",
  component: CommunicationCenterPage,
});
const gstinVerificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstin-verification",
  component: GSTINVerification,
});
const gstr2aRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr2a",
  component: GSTR2APage,
});
const gstr2bRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr2b",
  component: GSTR2BPage,
});
const gstr6Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr6",
  component: GSTR6Page,
});
const tdsTcsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tds-tcs",
  component: TDSTCSPage,
});
const grievanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/grievance",
  component: GrievancePage,
});
const kysRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/know-your-supplier",
  component: KnowYourSupplierPage,
});
const gstMediaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gst-media",
  component: GSTMediaPage,
});
const regCancellationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/registration-cancellation",
  component: RegistrationCancellationPage,
});
const dueDatesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/due-dates",
  component: DueDateCalendarPage,
});
const actsRulesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/acts-rules",
  component: ActsRulesPage,
});
const voluntaryPaymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/voluntary-payment",
  component: VoluntaryPaymentPage,
});
const matchMismatchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/match-mismatch",
  component: MatchMismatchPage,
});
const gstr10Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr10",
  component: GSTR10Page,
});
const gstinGeneratorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstin-generator",
  component: GSTINGeneratorPage,
});
const gstr7Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr7",
  component: GSTR7Page,
});
const gstr8Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr8",
  component: GSTR8Page,
});
const itc04Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/itc04",
  component: ITC04Page,
});
const pmt09Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pmt09",
  component: PMT09Page,
});
const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: UserProfilePage,
});
// V6 new routes
const eInvoiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/e-invoice",
  component: EInvoicePage,
});
const eInvoiceReportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/einvoice-reports",
  component: EInvoiceReportsPage,
});
const gstr4Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr4",
  component: GSTR4Page,
});
const gstr5Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr5",
  component: GSTR5Page,
});
const gstr9Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr9",
  component: GSTR9Page,
});
const gstr11Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gstr11",
  component: GSTR11Page,
});
const cmp08Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cmp08",
  component: CMP08Page,
});
const qrmpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/qrmp",
  component: QRMPPage,
});
const nilReturnRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/nil-return",
  component: NilReturnPage,
});
const scnReplyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/scn-reply",
  component: SCNReplyPage,
});
const appealRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/appeals",
  component: AppealPage,
});
const outwardSuppliesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/outward-supplies",
  component: OutwardSuppliesPage,
});
const inwardSuppliesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inward-supplies",
  component: InwardSuppliesPage,
});
const gstPractitionerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gst-practitioner",
  component: GSTPractitionerPage,
});
const isdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/isd",
  component: ISDPage,
});
const refundStatusRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/refund-status",
  component: RefundStatusPage,
});
const regCertRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/registration-certificate",
  component: RegistrationCertificatePage,
});
const amnestyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/amnesty",
  component: AmnestyPage,
});
const sevaKendraRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/seva-kendra",
  component: SevaKendraPage,
});
const feedbackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/feedback",
  component: FeedbackPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  dashboardRoute,
  gstinRoute,
  businessRoute,
  returnsRoute,
  newInvoiceRoute,
  invoicesRoute,
  itcRoute,
  paymentRoute,
  ledgerRoute,
  noticesRoute,
  caDashboardRoute,
  searchRoute,
  ewayBillRoute,
  registrationRoute,
  reportsRoute,
  documentsRoute,
  notificationsRoute,
  auditRoute,
  settingsRoute,
  helpRoute,
  adminRoute,
  refundRoute,
  trackApplicationRoute,
  amendRegistrationRoute,
  taxCalculatorRoute,
  hsnSearchRoute,
  imsRoute,
  gstr9cRoute,
  compositionRoute,
  lutRoute,
  advanceRulingRoute,
  bulkUploadRoute,
  ewayBillReportsRoute,
  rectificationRoute,
  demandOrdersRoute,
  personalHearingRoute,
  communicationCenterRoute,
  gstinVerificationRoute,
  gstr2aRoute,
  gstr2bRoute,
  gstr6Route,
  tdsTcsRoute,
  grievanceRoute,
  kysRoute,
  gstMediaRoute,
  regCancellationRoute,
  dueDatesRoute,
  actsRulesRoute,
  voluntaryPaymentRoute,
  matchMismatchRoute,
  gstr10Route,
  gstinGeneratorRoute,
  gstr7Route,
  gstr8Route,
  itc04Route,
  pmt09Route,
  profileRoute,
  // V6
  eInvoiceRoute,
  eInvoiceReportsRoute,
  gstr4Route,
  gstr5Route,
  gstr9Route,
  gstr11Route,
  cmp08Route,
  qrmpRoute,
  nilReturnRoute,
  scnReplyRoute,
  appealRoute,
  outwardSuppliesRoute,
  inwardSuppliesRoute,
  gstPractitionerRoute,
  isdRoute,
  refundStatusRoute,
  regCertRoute,
  amnestyRoute,
  sevaKendraRoute,
  feedbackRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </>
  );
}
