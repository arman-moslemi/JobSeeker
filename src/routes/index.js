import { createBrowserRouter } from "react-router-dom";
import TicketLayout from "../layouts/TicketLayout";

import {
    TicketLogin, ExpertLogin, UserTicketListPage, UserTicketShowPage, ExpertTicketShowPage,
    ExpertTicketList, VerifyLogin, MainLogin, ExpertForget, VerifyExpert, ChangePasswordExpertPage,
    RequestInformationPage,
    SecurityInternalRequestDetail,
    SecurityRequestsHistory,
    SetadDetailReport,
    ExpertMainLogin,
    UserRequestInformationForm,
    ProvincialExternalRecruitmentDashboard,
    FAQ,
    ContactUs,
    AdminDashboardPage,
    AdminUsersList,
    AdminIncreaseTime,
    ProvincialReport,
    OldManagerList,



} from "../pages";
import TicketUserLayout from "../layouts/TicketUserLayout";
import ExpertTicketListPage from "../pages/Ticket/ExpertTicketListPage";
import UserLayout from "../layouts/UserLayout";
import ProvincialHeadLayout from "../layouts/ProvincialHeadLayout";
import SetadLayout from "../layouts/SetadLayout";
import SecurityLayout from "../layouts/SecurityLayout";
import CentralLayout from "../layouts/CentralLayout";
import ProvincialMemberLayout from "../layouts/ProvincialMemberLayout";
import {
    UserDashboardPage, UserRequestsHistoryPage, UserLicensesPage, UserNoticesPage, UserProtestsPage, UserDocumentationPage,
    UserSupportPage, UserRequestInformationPage, UserRequestInformationAdditionalPage, UserRequestInformationEmploymentPage,
    UserRequestInformationJobPage, UserRequestInformationPersonalPage, UserRequestInformationUploadDocumentsPage
    , ProvincialHeadDashboard, ProvincialInternalRecruitmentDashboard, ProvencialInternalInitialReview, ProvencialInternalInitialReviewDetail
    , OldAgenciesListPage, OldAgenciesDetailPage, AddOldAgency, ProvencialUsersList, ProvincialAddUser,
    SetadDashboardPage, SetadChangePassPage, SignListPage, SetadStatisticalReportsPage, SetadForgetPass,
    SecurityDashboardPage, SecurityInternalRequests, CentralDashboardPage, CentralSubmittedAppeals,
    CentralSubmittedAppealsDetail, ProvincialMemberNewRequest, ProvincialMemberRequestDetail, ProvincialMemberRequestHistory,
    SetadMessageDetail, SetadMessageList, KaryabiList, UserNewTicketPage, ProvincialHeadViewRequestsStepsPage, UserRequestInformationForeign,
    AdminOnlyUsers, AdminProvinceUsers, AdminSetadUsers, AdminNewTicketPage, AdminSupportPage
} from "../pages";
import AdminLayout from "../layouts/AdminLayout";
import ProvincialKaryabiList from "../pages/ProvincialHead/ProvincialKaryabiList";
import SetadKaryabiList from "../pages/Setad/SetadKaryabiList";
import { Pishnevis } from "../components";

export const router = createBrowserRouter([

    {
        element: <TicketLayout />,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            {
                // path: '/ticketLogin',
                // element: <TicketLogin />,
                path: '/ticketLogin',
                element: <TicketLogin />,
            },

            {
                path: '/expertLogin',
                element: <ExpertLogin />,

            }
            ,
            {
                path: '/verifyExpert',
                element: <VerifyExpert />,

            },
            {
                path: '/verify',
                element: <VerifyLogin />,

            },
            {
                path: '/forgetPassword',
                element: <ExpertForget />,

            },

            {
                path: '/changePassword',
                element: <ChangePasswordExpertPage />,

            },

        ],
    },
    {
        element: <TicketUserLayout />,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            {
                path: '/userTicketList',
                element: <UserTicketListPage />,

            },
            {
                path: '/userTicketShow',
                element: <UserTicketShowPage />,

            },
            {
                path: '/expertTicketShow',
                element: <ExpertTicketShowPage />,

            },
            {
                path: '/expertTicketList',
                element: <ExpertTicketListPage />,

            },
        ],
    },
    {
        element: <UserLayout />,
        path: '/user',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            { path: 'pishnevis', element: <div className="w-full h-full flex justify-center py-10"><Pishnevis /></div> },
            { path: 'dashboard', element: <UserDashboardPage /> },
            { path: 'requestsHistory', element: <UserRequestsHistoryPage /> },
            { path: 'licenses', element: <UserLicensesPage /> },
            { path: 'notices', element: <UserNoticesPage /> },
            { path: 'protests', element: <UserProtestsPage /> },
            { path: 'documentation', element: <UserDocumentationPage /> },
            { path: 'support', element: <UserSupportPage /> },
            { path: 'newTicket', element: <UserNewTicketPage /> },
            {
                path: 'requestInformation', element: <UserRequestInformationPage />, errorElement: (<h3 className="text-center">No Information !</h3>),
                children: [

                    { path: 'additional', element: <UserRequestInformationAdditionalPage /> },
                    { path: 'employment', element: <UserRequestInformationEmploymentPage /> },
                    { path: 'job', element: <UserRequestInformationJobPage /> },
                    { path: 'personal', element: <UserRequestInformationPersonalPage /> },
                    { path: 'uploadDocuments', element: <UserRequestInformationUploadDocumentsPage /> },
                    { path: 'form', element: <UserRequestInformationForm /> },
                    { path: 'foreign', element: <UserRequestInformationForeign /> },
                ],
            },

        ],
    },
    {
        element: <ProvincialHeadLayout />,
        path: '/provincial',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'dashboard', element: <ProvincialHeadDashboard /> },



            { path: 'internal/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={true} /> },
            { path: 'external/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={false} /> },
            { path: 'request/:requestType', element: <ProvencialInternalInitialReview /> },
            { path: 'external/:requestType', element: <ProvencialInternalInitialReview isDakheli={false} /> },
            { path: 'request/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail /> },
            { path: 'external/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail isDakheli={false} /> },
            { path: 'requestsStepsPage', element: <ProvincialHeadViewRequestsStepsPage /> },
            { path: 'oldAgenciesList', element: <OldAgenciesListPage /> },
            { path: 'oldAgenciesList/detail', element: <OldAgenciesDetailPage /> },
            { path: 'addOldAgency', element: <AddOldAgency /> },
            { path: 'usersList', element: <ProvencialUsersList /> },
            { path: 'usersList/add', element: <ProvincialAddUser /> },
            {
                path: 'requestInformation', element: <RequestInformationPage />, errorElement: (<h3 className="text-center">No Information !</h3>),
            },
            { path: 'report', element: <ProvincialReport /> },
            { path: 'oldManagerList', element: <OldManagerList /> },
            { path: 'karyabiList', element: <ProvincialKaryabiList /> }
        ],
    },
    {
        element: <SetadLayout />,
        path: '/setad',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'dashboard', element: <ProvincialHeadDashboard mainRole={"setad"} /> },
            { path: 'staticalReport', element: <SetadStatisticalReportsPage /> },
            { path: 'detailReport', element: <SetadDetailReport /> },
            { path: 'report', element: <ProvincialReport mainRole={"setad"} /> },
            { path: 'signList', element: <SignListPage /> },
            { path: 'changepassword', element: <SetadChangePassPage /> },
            { path: 'message', element: <SetadMessageList /> },
            { path: 'message/view', element: <SetadMessageDetail /> },
            { path: 'karyabiList', element: <ProvincialKaryabiList /> },
            { path: 'request/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail mainRole={"setad"} /> },

        ],
    }, {
        element: <SecurityLayout />,
        path: '/security',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'dashboard', element: <ProvincialHeadDashboard mainRole={"security"} /> },
            { path: 'internal/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={true} mainRole={"security"} /> },
            { path: 'external/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={false} mainRole={"security"} /> },
            { path: 'request/:requestType', element: <ProvencialInternalInitialReview mainRole={"security"} /> },
            { path: 'request/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail mainRole={"security"} /> },
            { path: 'internalRequest', element: <SecurityInternalRequests /> },
            { path: 'internalRequest/detail', element: <SecurityInternalRequestDetail /> },
            { path: 'requestsHistory', element: <SecurityRequestsHistory /> },

        ],
    },
    {
        element: <SecurityLayout mainRole={"daryayi"} />,
        path: '/daryayi',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'dashboard', element: <ProvincialHeadDashboard mainRole={"daryayi"} /> },
            { path: 'internal/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={true} mainRole={"daryayi"} /> },
            { path: 'external/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={false} mainRole={"daryayi"} /> },
            { path: 'request/:requestType', element: <ProvencialInternalInitialReview mainRole={"security"} /> },
            { path: 'request/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail mainRole={"daryayi"} /> },
            // { path: 'internalRequest', element: <SecurityInternalRequests /> },
            // { path: 'internalRequest/detail', element: <SecurityInternalRequestDetail /> },
            // { path: 'requestsHistory', element: <SecurityRequestsHistory /> },
        ],
    },

    {
        element: <CentralLayout />,
        path: '/central',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'dashboard', element: <CentralDashboardPage /> },
            { path: 'submittedAppeals', element: <CentralSubmittedAppeals /> },
            { path: 'request/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail mainRole={"central"} /> },
            { path: 'submittedAppeals/detail', element: <CentralSubmittedAppealsDetail /> },
            { path: 'requestsHistory', element: <SecurityRequestsHistory /> },

        ],
    }, {
        element: <ProvincialMemberLayout />,
        path: '/provincialMember',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'newRequest', element: <ProvincialMemberNewRequest /> },
            { path: 'request/detail', element: <ProvincialMemberRequestDetail /> },
            { path: 'requestHistory', element: <ProvincialMemberRequestHistory /> },


        ],
    }, {
        element: <AdminLayout />,
        path: '/admin',
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [

            { path: 'dashboard', element: <ProvincialHeadDashboard mainRole={"admin"} /> },
            // { path: 'report', element: <ProvincialReport mainRole={"setad"} /> },
            { path: 'staticalReport', element: <SetadStatisticalReportsPage /> },
            { path: 'detailReport', element: <SetadDetailReport /> },
            { path: 'report', element: <ProvincialReport mainRole={"setad"} /> },
            { path: 'changePassword', element: <SetadChangePassPage mainRole={"admin"} /> },
            { path: 'users', element: <AdminOnlyUsers /> },
            { path: 'provinceUsers', element: <AdminProvinceUsers /> },
            { path: 'setadUsers', element: <AdminSetadUsers /> },
            { path: 'usersList/add', element: <ProvincialAddUser mainRole={"admin"} /> },
            { path: 'internal/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={true} mainRole={"admin"} /> },
            { path: 'external/dashboard', element: <ProvincialInternalRecruitmentDashboard isDakheli={false} mainRole={"admin"} /> },
            { path: 'request/:requestType/:ostanCode', element: <ProvencialInternalInitialReview mainRole={"admin"} /> },
            { path: 'request/detail/:requestType/:requestId', element: <ProvencialInternalInitialReviewDetail mainRole={"admin"} /> },
            { path: 'usersList', element: <AdminUsersList /> },
            { path: 'increaseTime', element: <AdminIncreaseTime /> },
            { path: 'support', element: <AdminSupportPage /> },
            { path: 'newTicket', element: <AdminNewTicketPage /> },


        ],
    },
    {

        path: "/",
        element: <MainLogin />,
        errorElement: <h3 className="text-center">Nothing !</h3>,
    },
    {

        path: "/karyabiList",
        element: <KaryabiList />,
        errorElement: <h3 className="text-center">Nothing !</h3>,
    },
    {

        path: "/faq",
        element: <FAQ />,
        errorElement: <h3 className="text-center">Nothing !</h3>,
    },
    {

        path: "/contact-us",
        element: <ContactUs />,
        errorElement: <h3 className="text-center">Nothing !</h3>,
    },
    {
        path: "/expertMainLogin",
        element: <ExpertMainLogin />,
        errorElement: <h3 className="text-center">Nothing !</h3>,
    },
    {
        path: "/forgetPass",
        element: <SetadForgetPass />,
        errorElement: <h3 className="text-center">Nothing !</h3>,
    },

])