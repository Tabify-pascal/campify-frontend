/**
 * @file AppRouter.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import {
    createBrowserRouter,
    Navigate,
    RouterProvider,
} from "react-router-dom";

import Layout from "../../components/layout/Layout/Layout";
import AdminLayout from "../../components/layout/AdminLayout/AdminLayout";
import AccountLayout from "../../components/layout/AccountLayout/AccountLayout";

import HomePage from "../../features/home/pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";

import SpotsPage from "../../features/spots/pages/SpotsPage";
import SpotDetailPage from "../../features/spots/pages/SpotDetailPage";

import ReservationPage from "../../features/reservations/pages/ReservationPage";
import ConfirmationPage from "../../features/confirmations/pages/ConfirmationPage";


import NewsPage from "../../features/news/pages/NewsPage";
import NewsDetailPage from "../../features/news/pages/NewsDetailPage";

// Footer
import ContactPage from "../../features/contact/pages/ContactPage";
import FaqPage from "../../features/faq/pages/FaqPage";
import PrivacyPage from "../../features/privacy/pages/PrivacyPage";


// Auth
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";
import ProtectedAccountRoute from "../../features/auth/route/ProtectedAccountRoute";
import ProtectedAdminRoute from "../../features/auth/route/ProtectedAdminRoute";
import VerifyEmailPage from "../../features/auth/pages/VerifyEmailPage";

// Account
import AccountReservationsPage from "../../features/account/pages/AccountReservationsPage";

// Admin dashboard
import AdminDashboardPage from "../../features/admin/dashboard/pages/Dashboard";

// Admin spots
import AdminSpotsPage from "../../features/admin/spots/pages/AdminSpotsPage";
import AdminSpotCreatePage from "../../features/admin/spots/pages/AdminSpotCreatePage";
import AdminSpotEditPage from "../../features/admin/spots/pages/AdminSpotEditPage";

// Admin news
import AdminNewsPage from "../../features/admin/news/pages/AdminNewsPage";
import AdminNewsCreatePage from "../../features/admin/news/pages/AdminNewsCreatePage";
import AdminNewsEditPage from "../../features/admin/news/pages/AdminNewsEditPage";

// Admin reservations
import AdminReservationsPage from "../../features/admin/reservations/pages/AdminReservationsPage";
import AdminReservationDetailPage from "../../features/admin/reservations/pages/AdminReservationDetailPage";

// Admin FAQs
import AdminFaqPage from "../../features/admin/faqs/pages/AdminFaqPage";
import AdminFaqEditPage from "../../features/admin/faqs/pages/AdminFaqEditPage";
import AdminFaqCreatePage from "../../features/admin/faqs/pages/AdminCreateFaq";

// Admin messages
import AdminMessagePage from "../../features/admin/messages/pages/AdminMessagesPage";
import AdminMessageDetailPage from "../../features/admin/messages/pages/AdminMessageDetailPage";
import AdminCampingsPage from "../../features/admin/campings/pages/AdminCampingsPage";
import AdminCampingCreatePage from "../../features/admin/campings/pages/AdminCampingCreatePage";
import AdminCampingEditPage from "../../features/admin/campings/pages/AdminCampingEditPage";
import CampingDetailPage from "../../features/campings/pages/CampingDetailPage";
import CampingsPage from "../../features/campings/pages/CampingsPage";
import ProtectedAdminOnlyRoute from "../../features/auth/route/ProtectedAdminOnlyRoute";
import CheckoutPage from "../../features/reservations/pages/CheckoutPage";

/**
 * Defines the application routes, layouts and role-based access rules.
 *
 * Public routes are accessible to all visitors.
 * Account routes require an authenticated customer.
 * Management routes require an administrator or manager.
 * Selected management routes are restricted to administrators.
 */
const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <NotFoundPage />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            // Public
            {
                path: "plaatsen",
                element: <SpotsPage />,
            },
            {
                path: "plaatsen/:spotId",
                element: <SpotDetailPage />,
            },
            {
                path: "reserveren",
                element: <ReservationPage />,
            },
            {
                path: "bevestiging",
                element: <ConfirmationPage />,
            },
            {
                path: "contact",
                element: <ContactPage />,
            },
            {
                path: "faq",
                element: <FaqPage />,
            },
            {
                path: "privacy",
                element: <PrivacyPage />,
            },
            {
                path: "nieuws",
                element: <NewsPage />,
            },
            {
                path: "nieuws/:newsId",
                element: <NewsDetailPage />,
            },
            {
                path: "campings",
                element: <CampingsPage />,
            },
            {
                path: "campings/:campingId",
                element: <CampingDetailPage />,
            },
            {
                path: "checkout/:reservationId",
                element: <CheckoutPage />,
            },


            // Auth
            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "register",
                element: <RegisterPage />,
            },
            {
                path: "verify-email",
                element: <VerifyEmailPage />,
            },

            // Customer account
            {
                element: <ProtectedAccountRoute />,
                children: [
                    {
                        path: "account",
                        element: <AccountLayout />,
                        children: [
                            {
                                index: true,
                                element: (
                                    <Navigate
                                        to="reservations"
                                        replace
                                    />
                                ),
                            },
                            {
                                path: "reservations",
                                element: <AccountReservationsPage />,
                            },
                        ],
                    },
                ],
            },
        ],
    },

    // Admin
    {
        element: <ProtectedAdminRoute />,
        children: [
            {
                path: "/admin",
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element: <AdminDashboardPage />,
                    },
                    {
                        path: "campings",
                        element: <AdminCampingsPage />,
                    },
                    {
                        path: "campings/:campingId/edit",
                        element: <AdminCampingEditPage />,
                    },
                    {
                        path: "spots",
                        element: <AdminSpotsPage />,
                    },
                    {
                        path: "spots/new",
                        element: <AdminSpotCreatePage />,
                    },
                    {
                        path: "spots/:spotId/edit",
                        element: <AdminSpotEditPage />,
                    },
                    {
                        path: "reservations",
                        element: <AdminReservationsPage />,
                    },
                    {
                        path: "reservations/:reservationId",
                        element: <AdminReservationDetailPage />,
                    },
                    {
                        path: "messages",
                        element: <AdminMessagePage />,
                    },
                    {
                        path: "messages/:messageId",
                        element: <AdminMessageDetailPage />,
                    },
                    // Restrict selected management features to administrators.
                    {
                        element: <ProtectedAdminOnlyRoute />,
                        children: [
                            {
                                path: "news",
                                element: <AdminNewsPage />,
                            },
                            {
                                path: "news/new",
                                element: <AdminNewsCreatePage />,
                            },
                            {
                                path: "news/:newsId/edit",
                                element: <AdminNewsEditPage />,
                            },
                            {
                                path: "faqs",
                                element: <AdminFaqPage />,
                            },
                            {
                                path: "faqs/new",
                                element: <AdminFaqCreatePage />,
                            },
                            {
                                path: "faqs/:faqId/edit",
                                element: <AdminFaqEditPage />,
                            },
                            {
                                path: "campings/new",
                                element: <AdminCampingCreatePage />,
                            }
                        ],
                    },
                ],
            },
        ],
    },
]);

/**
 * Provides the application router to the React component tree.
 */
export default function AppRouter() {
    return <RouterProvider router={router} />;
}
