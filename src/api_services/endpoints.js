export const endpoints = {
    clientAuth: `/user/client/signup`,
    verifyOtp: '/user/otp/verify',
    finishClientAuth: '/user/client/signup/finish',
    studentSignup: '/user/student/signup',
    verifyEmailOtp: '/user/email/verify',
    studentSignupFinish: '/user/student/signup/finish',
    studentLogin: '/user/student/login',
    studentHomePageData: "/gig/",
}

export const basicEndpoints = [
    endpoints.clientAuth,
    endpoints.studentSignup,
    endpoints.studentLogin,
]