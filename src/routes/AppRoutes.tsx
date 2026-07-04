import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { AccountLayout } from '@/layouts/AccountLayout'
import { CheckoutLayout } from '@/layouts/CheckoutLayout'
import { HomePage } from '@/pages/Home'
import { AboutPage } from '@/pages/About'
import { OurStoryPage } from '@/pages/OurStory'
import { SustainabilityPage } from '@/pages/Sustainability'
import { IngredientsPage } from '@/pages/Ingredients'
import { BlogPage } from '@/pages/Blog'
import { BlogDetailsPage } from '@/pages/BlogDetails'
import { StoreLocatorPage } from '@/pages/StoreLocator'
import { SearchResultsPage } from '@/pages/SearchResults'
import { ShopPage } from '@/pages/Shop'
import { CategoriesPage } from '@/pages/Categories'
import { CategoryDetailsPage } from '@/pages/CategoryDetails'
import { CollectionsPage } from '@/pages/Collections'
import { CollectionDetailsPage } from '@/pages/CollectionDetails'
import { BrandsPage } from '@/pages/Brands'
import { BrandDetailsPage } from '@/pages/BrandDetails'
import { ProductDetailsPage } from '@/pages/ProductDetails'
import { ComparePage } from '@/pages/Compare'
import { WishlistPage } from '@/pages/Wishlist'
import { MaintenancePage } from '@/pages/Maintenance'
import { NotFoundPage } from '@/pages/NotFound'
import { LoginPage } from '@/pages/auth/Login'
import { RegisterPage } from '@/pages/auth/Register'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPassword'
import { ResetPasswordPage } from '@/pages/auth/ResetPassword'
import { VerifyOtpPage } from '@/pages/auth/VerifyOtp'
import { VerifyEmailPage } from '@/pages/auth/VerifyEmail'
import { TwoFactorPage } from '@/pages/auth/TwoFactor'
import { AccountDashboardPage } from '@/pages/account/Dashboard'
import { ProfilePage } from '@/pages/account/Profile'
import { AddressesPage } from '@/pages/account/Addresses'
import { OrdersPage } from '@/pages/account/Orders'
import { OrderDetailsPage } from '@/pages/account/OrderDetails'
import { OrderTrackingPage } from '@/pages/account/OrderTracking'
import { PaymentsPage } from '@/pages/account/Payments'
import { NotificationsPage } from '@/pages/account/Notifications'
import { LoyaltyPage } from '@/pages/account/Loyalty'
import { CouponsPage } from '@/pages/account/Coupons'
import { GiftCardsPage } from '@/pages/account/GiftCards'
import { WalletPage } from '@/pages/account/Wallet'
import { RecentlyViewedPage } from '@/pages/account/RecentlyViewed'
import { SecurityPage } from '@/pages/account/Security'
import { ChangePasswordPage } from '@/pages/account/ChangePassword'
import { DeleteAccountPage } from '@/pages/account/DeleteAccount'
import { CartPage } from '@/pages/Cart'
import { CheckoutShippingPage } from '@/pages/checkout/Shipping'
import { CheckoutBillingPage } from '@/pages/checkout/Billing'
import { CheckoutPaymentPage } from '@/pages/checkout/Payment'
import { CheckoutReviewPage } from '@/pages/checkout/Review'
import { OrderConfirmationPage } from '@/pages/checkout/OrderConfirmation'
import { ContactPage } from '@/pages/Contact'
import { HelpPage } from '@/pages/Help'
import { TicketSupportPage } from '@/pages/TicketSupport'
import { FaqsPage } from '@/pages/Faqs'
import { PrivacyPolicyPage } from '@/pages/legal/PrivacyPolicy'
import { TermsOfServicePage } from '@/pages/legal/TermsOfService'
import { ShippingPolicyPage } from '@/pages/legal/ShippingPolicy'
import { ReturnPolicyPage } from '@/pages/legal/ReturnPolicy'
import { CookiePolicyPage } from '@/pages/legal/CookiePolicy'
import { ROUTES } from '@/routes/paths'

export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.maintenance} element={<MaintenancePage />} />
      <Route path={ROUTES.login} element={<LoginPage />} />
      <Route path={ROUTES.register} element={<RegisterPage />} />
      <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
      <Route path={ROUTES.resetPassword} element={<ResetPasswordPage />} />
      <Route path={ROUTES.verifyOtp} element={<VerifyOtpPage />} />
      <Route path={ROUTES.verifyEmail} element={<VerifyEmailPage />} />
      <Route path={ROUTES.twoFactor} element={<TwoFactorPage />} />

      <Route element={<CheckoutLayout />}>
        <Route path={ROUTES.checkout} element={<Navigate to={ROUTES.checkoutShipping} replace />} />
        <Route path={ROUTES.checkoutShipping} element={<CheckoutShippingPage />} />
        <Route path={ROUTES.checkoutBilling} element={<CheckoutBillingPage />} />
        <Route path={ROUTES.checkoutPayment} element={<CheckoutPaymentPage />} />
        <Route path={ROUTES.checkoutReview} element={<CheckoutReviewPage />} />
        <Route path={ROUTES.orderConfirmation} element={<OrderConfirmationPage />} />
      </Route>

      <Route element={<MainLayout />}>
        <Route path={ROUTES.cart} element={<CartPage />} />
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.ourStory} element={<OurStoryPage />} />
        <Route path={ROUTES.sustainability} element={<SustainabilityPage />} />
        <Route path={ROUTES.ingredients} element={<IngredientsPage />} />
        <Route path={ROUTES.blog} element={<BlogPage />} />
        <Route path={ROUTES.blogDetails} element={<BlogDetailsPage />} />
        <Route path={ROUTES.storeLocator} element={<StoreLocatorPage />} />
        <Route path={ROUTES.search} element={<SearchResultsPage />} />

        <Route path={ROUTES.shop} element={<ShopPage />} />
        <Route path={ROUTES.categories} element={<CategoriesPage />} />
        <Route path={ROUTES.categoryDetails} element={<CategoryDetailsPage />} />
        <Route path={ROUTES.collections} element={<CollectionsPage />} />
        <Route path={ROUTES.collectionDetails} element={<CollectionDetailsPage />} />
        <Route path={ROUTES.brands} element={<BrandsPage />} />
        <Route path={ROUTES.brandDetails} element={<BrandDetailsPage />} />
        <Route path={ROUTES.product} element={<ProductDetailsPage />} />
        <Route path={ROUTES.compare} element={<ComparePage />} />
        <Route path={ROUTES.wishlist} element={<WishlistPage />} />

        <Route path="account" element={<AccountLayout />}>
          <Route index element={<AccountDashboardPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="addresses" element={<AddressesPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="orders/:orderId" element={<OrderDetailsPage />} />
          <Route path="orders/:orderId/tracking" element={<OrderTrackingPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="loyalty" element={<LoyaltyPage />} />
          <Route path="coupons" element={<CouponsPage />} />
          <Route path="gift-cards" element={<GiftCardsPage />} />
          <Route path="wallet" element={<WalletPage />} />
          <Route path="recently-viewed" element={<RecentlyViewedPage />} />
          <Route path="security" element={<SecurityPage />} />
          <Route path="security/change-password" element={<ChangePasswordPage />} />
          <Route path="security/delete-account" element={<DeleteAccountPage />} />
        </Route>

        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.help} element={<HelpPage />} />
        <Route path={ROUTES.ticketSupport} element={<TicketSupportPage />} />
        <Route path={ROUTES.faqs} element={<FaqsPage />} />
        <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicyPage />} />
        <Route path={ROUTES.termsOfService} element={<TermsOfServicePage />} />
        <Route path={ROUTES.shippingPolicy} element={<ShippingPolicyPage />} />
        <Route path={ROUTES.returnPolicy} element={<ReturnPolicyPage />} />
        <Route path={ROUTES.cookiePolicy} element={<CookiePolicyPage />} />

        <Route path={ROUTES.notFound} element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
