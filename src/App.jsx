import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Blank from "./pages/Blank";
import BootstrapAlert from "./pages/BootstrapAlert";
import BootstrapBadge from "./pages/BootstrapBadge";
import BootstrapBreadcrumb from "./pages/BootstrapBreadcrumb";
import BootstrapButtons from "./pages/BootstrapButtons";
import BootstrapCard from "./pages/BootstrapCard";
import BootstrapCarousel from "./pages/BootstrapCarousel";
import BootstrapCollapse from "./pages/BootstrapCollapse";
import BootstrapDropdown from "./pages/BootstrapDropdown";
import BootstrapForm from "./pages/BootstrapForm";
import BootstrapListGroup from "./pages/BootstrapListGroup";
import BootstrapMediaObject from "./pages/BootstrapMediaObject";
import BootstrapModal from "./pages/BootstrapModal";
import BootstrapNav from "./pages/BootstrapNav";
import BootstrapNavbar from "./pages/BootstrapNavbar";
import BootstrapPagination from "./pages/BootstrapPagination";
import BootstrapPopover from "./pages/BootstrapPopover";
import BootstrapProgress from "./pages/BootstrapProgress";
import BootstrapTable from "./pages/BootstrapTable";
import BootstrapTooltip from "./pages/BootstrapTooltip";
import BootstrapTypography from "./pages/BootstrapTypography";
import ComponentsArticle from "./pages/ComponentsArticle";
import ComponentsAvatar from "./pages/ComponentsAvatar";
import ComponentsChatBox from "./pages/ComponentsChatBox";
import ComponentsEmptyState from "./pages/ComponentsEmptyState";
import ComponentsGallery from "./pages/ComponentsGallery";
import ComponentsHero from "./pages/ComponentsHero";
import ComponentsMultipleUpload from "./pages/ComponentsMultipleUpload";
import ComponentsPricing from "./pages/ComponentsPricing";
import ComponentsStatistic from "./pages/ComponentsStatistic";
import ComponentsTab from "./pages/ComponentsTab";
import ComponentsTable from "./pages/ComponentsTable";
import ComponentsUser from "./pages/ComponentsUser";
import ComponentsWizard from "./pages/ComponentsWizard";
import FeaturesActivities from "./pages/FeaturesActivities";
import FeaturesPostCreate from "./pages/FeaturesPostCreate";
import FeaturesPosts from "./pages/FeaturesPosts";
import FeaturesProfile from "./pages/FeaturesProfile";
import FeaturesSettingDetail from "./pages/FeaturesSettingDetail";
import FeaturesSettings from "./pages/FeaturesSettings";
import FeaturesTickets from "./pages/FeaturesTickets";
import FormsAdvancedForm from "./pages/FormsAdvancedForm";
import FormsEditor from "./pages/FormsEditor";
import FormsValidation from "./pages/FormsValidation";
import GmapsAdvancedRoute from "./pages/GmapsAdvancedRoute";
import GmapsDraggableMarker from "./pages/GmapsDraggableMarker";
import GmapsGeocoding from "./pages/GmapsGeocoding";
import GmapsGeolocation from "./pages/GmapsGeolocation";
import GmapsMarker from "./pages/GmapsMarker";
import GmapsMultipleMarker from "./pages/GmapsMultipleMarker";
import GmapsRoute from "./pages/GmapsRoute";
import GmapsSimple from "./pages/GmapsSimple";
import Dashboard from "./pages/Dashboard";
import DashboardEcommerce from "./pages/DashboardEcommerce";
import ModulesCalendar from "./pages/ModulesCalendar";
import ModulesChartjs from "./pages/ModulesChartjs";
import ModulesDatatables from "./pages/ModulesDatatables";
import ModulesFlag from "./pages/ModulesFlag";
import ModulesFontAwesome from "./pages/ModulesFontAwesome";
import ModulesIonIcons from "./pages/ModulesIonIcons";
import ModulesOwlCarousel from "./pages/ModulesOwlCarousel";
import ModulesSparkline from "./pages/ModulesSparkline";
import ModulesSweetAlert from "./pages/ModulesSweetAlert";
import ModulesToastr from "./pages/ModulesToastr";
import ModulesVectorMap from "./pages/ModulesVectorMap";
import ModulesWeatherIcon from "./pages/ModulesWeatherIcon";
import UtilitiesInvoice from "./pages/UtilitiesInvoice";
import AuthForgotPassword from "./pages/AuthForgotPassword";
import AuthLogin from "./pages/AuthLogin";
import AuthLogin2 from "./pages/AuthLogin2";
import AuthRegister from "./pages/AuthRegister";
import AuthResetPassword from "./pages/AuthResetPassword";
import Errors403 from "./pages/Errors403";
import Errors404 from "./pages/Errors404";
import Errors500 from "./pages/Errors500";
import Errors503 from "./pages/Errors503";
import UtilitiesContact from "./pages/UtilitiesContact";
import UtilitiesSubscribe from "./pages/UtilitiesSubscribe";
import Credits from "./pages/Credits";
import LayoutDefault from "./pages/LayoutDefault";
import LayoutTransparent from "./pages/LayoutTransparent";
import LayoutTopNavigation from "./pages/LayoutTopNavigation";

export default function App() {
    return (
        <Routes>
            <Route path="/auth-forgot-password" element={<AuthForgotPassword />} />
            <Route path="/auth-login" element={<AuthLogin />} />
            <Route path="/auth-login-2" element={<AuthLogin2 />} />
            <Route path="/auth-register" element={<AuthRegister />} />
            <Route path="/auth-reset-password" element={<AuthResetPassword />} />
            <Route path="/errors-403" element={<Errors403 />} />
            <Route path="/errors-404" element={<Errors404 />} />
            <Route path="/errors-500" element={<Errors500 />} />
            <Route path="/errors-503" element={<Errors503 />} />
            <Route path="/layout-top-navigation" element={<LayoutTopNavigation />} />

            <Route path="/" element={<Layout />}>
                <Route path="blank" element={<Blank />} />
                <Route path="bootstrap-alert" element={<BootstrapAlert />} />
                <Route path="bootstrap-badge" element={<BootstrapBadge />} />
                <Route path="bootstrap-breadcrumb" element={<BootstrapBreadcrumb />} />
                <Route path="bootstrap-buttons" element={<BootstrapButtons />} />
                <Route path="bootstrap-card" element={<BootstrapCard />} />
                <Route path="bootstrap-carousel" element={<BootstrapCarousel />} />
                <Route path="bootstrap-collapse" element={<BootstrapCollapse />} />
                <Route path="bootstrap-dropdown" element={<BootstrapDropdown />} />
                <Route path="bootstrap-form" element={<BootstrapForm />} />
                <Route path="bootstrap-list-group" element={<BootstrapListGroup />} />
                <Route path="bootstrap-media-object" element={<BootstrapMediaObject />} />
                <Route path="bootstrap-modal" element={<BootstrapModal />} />
                <Route path="bootstrap-nav" element={<BootstrapNav />} />
                <Route path="bootstrap-navbar" element={<BootstrapNavbar />} />
                <Route path="bootstrap-pagination" element={<BootstrapPagination />} />
                <Route path="bootstrap-popover" element={<BootstrapPopover />} />
                <Route path="bootstrap-progress" element={<BootstrapProgress />} />
                <Route path="bootstrap-table" element={<BootstrapTable />} />
                <Route path="bootstrap-tooltip" element={<BootstrapTooltip />} />
                <Route path="bootstrap-typography" element={<BootstrapTypography />} />
                <Route path="components-article" element={<ComponentsArticle />} />
                <Route path="components-avatar" element={<ComponentsAvatar />} />
                <Route path="components-chat-box" element={<ComponentsChatBox />} />
                <Route path="components-empty-state" element={<ComponentsEmptyState />} />
                <Route path="components-gallery" element={<ComponentsGallery />} />
                <Route path="components-hero" element={<ComponentsHero />} />
                <Route path="components-multiple-upload" element={<ComponentsMultipleUpload />} />
                <Route path="components-pricing" element={<ComponentsPricing />} />
                <Route path="components-statistic" element={<ComponentsStatistic />} />
                <Route path="components-tab" element={<ComponentsTab />} />
                <Route path="components-table" element={<ComponentsTable />} />
                <Route path="components-user" element={<ComponentsUser />} />
                <Route path="components-wizard" element={<ComponentsWizard />} />
                <Route path="features-activities" element={<FeaturesActivities />} />
                <Route path="features-post-create" element={<FeaturesPostCreate />} />
                <Route path="features-posts" element={<FeaturesPosts />} />
                <Route path="features-profile" element={<FeaturesProfile />} />
                <Route path="features-setting-detail" element={<FeaturesSettingDetail />} />
                <Route path="features-settings" element={<FeaturesSettings />} />
                <Route path="features-tickets" element={<FeaturesTickets />} />
                <Route path="forms-advanced-form" element={<FormsAdvancedForm />} />
                <Route path="forms-editor" element={<FormsEditor />} />
                <Route path="forms-validation" element={<FormsValidation />} />
                <Route path="gmaps-advanced-route" element={<GmapsAdvancedRoute />} />
                <Route path="gmaps-draggable-marker" element={<GmapsDraggableMarker />} />
                <Route path="gmaps-geocoding" element={<GmapsGeocoding />} />
                <Route path="gmaps-geolocation" element={<GmapsGeolocation />} />
                <Route path="gmaps-marker" element={<GmapsMarker />} />
                <Route path="gmaps-multiple-marker" element={<GmapsMultipleMarker />} />
                <Route path="gmaps-route" element={<GmapsRoute />} />
                <Route path="gmaps-simple" element={<GmapsSimple />} />
                <Route index element={<Dashboard />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="dashboard-ecommerce" element={<DashboardEcommerce />} />
                <Route path="modules-calendar" element={<ModulesCalendar />} />
                <Route path="modules-chartjs" element={<ModulesChartjs />} />
                <Route path="modules-datatables" element={<ModulesDatatables />} />
                <Route path="modules-flag" element={<ModulesFlag />} />
                <Route path="modules-font-awesome" element={<ModulesFontAwesome />} />
                <Route path="modules-ion-icons" element={<ModulesIonIcons />} />
                <Route path="modules-owl-carousel" element={<ModulesOwlCarousel />} />
                <Route path="modules-sparkline" element={<ModulesSparkline />} />
                <Route path="modules-sweet-alert" element={<ModulesSweetAlert />} />
                <Route path="modules-toastr" element={<ModulesToastr />} />
                <Route path="modules-vector-map" element={<ModulesVectorMap />} />
                <Route path="modules-weather-icon" element={<ModulesWeatherIcon />} />
                <Route path="utilities-invoice" element={<UtilitiesInvoice />} />
                <Route path="utilities-contact" element={<UtilitiesContact />} />
                <Route path="utilities-subscribe" element={<UtilitiesSubscribe />} />
                <Route path="credits" element={<Credits />} />
                <Route path="layout-default" element={<LayoutDefault />} />
                <Route path="layout-transparent" element={<LayoutTransparent />} />
            </Route>
        </Routes>
    );
}
