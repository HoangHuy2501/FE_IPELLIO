import { Component } from "react";
import RouterPath from "./RouterPath";
import { ROLES } from "../middleware/role";
// pages auth
import Login from "../pages/auth/Login";
// layout customer
import Layout_customer from "../layout/layout_customer";
import Dashboard from "../pages/customer/Dashboard";
import Test from "../pages/customer/Test";
import ViewDetails from "../pages/customer/ViewDetails";
import Feedback from "../pages/customer/Feedback";
// layout admin
import Layout_Admin from "../layout/layout_Admin";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import RentalProduct from "../pages/admin/RentalProduct";
import ProductAdmin from "../pages/admin/ProductAdmin";
import Revenue from "../pages/admin/Revenue";
import CategoryAdmin from "../pages/admin/CategoryAdmin";
import FeedbackAdmin from "../pages/admin/FeedbackAdmin";
const publicRoutes=[
      {
    path: "/auth/housenam/login",component: Login
  },
  {
    path:'/',
    component: Dashboard,
    // component: Test,
    layout: Layout_customer
  },
  {
    path: RouterPath.dashboard,
    component: Dashboard,
    layout: Layout_customer,
  },{
    path: RouterPath.viewDetails,
    component: ViewDetails,
    layout: Layout_customer,
  },{
    path: RouterPath.feedback,
    component: Feedback,
    layout: Layout_customer,
  }
]

const protectedRoutes = {
    //Admin quản trị hệ thống
    //User người dùng 
    admin: {
        Layout:Layout_Admin,
        role: [ROLES.ADMIN],
        routes:[
            {path: "/admin", component: DashboardAdmin},
            {path: RouterPath.dashboardAdmin, component: DashboardAdmin},
            {path: RouterPath.rentProductAdmin, component: RentalProduct},
            {path: RouterPath.productAdmin, component: ProductAdmin},
            {path: RouterPath.revenueAdmin, component: Revenue},
            {path: RouterPath.feedbackAdmin, component: FeedbackAdmin},
            {path: RouterPath.categoryAdmin, component: CategoryAdmin},
        ]
    }
};
export {publicRoutes, protectedRoutes}