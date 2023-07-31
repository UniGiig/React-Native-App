export const endpoints = {
    clientAuth: '/user/client/signup',
    verifyOtp: '/user/otp/verify',
    finishClientAuth: '/user/client/signup/finish',
    studentSignup: '/user/student/signup',
    verifyEmailOtp: '/user/email/verify',
    studentSignupFinish: '/user/student/signup/finish',
    studentLogin: '/user/student/login',
    studentSetup: '/user/student/setup',
    studentHomePageData: "/gig/",
    gigInfo: "/gig/?id=",
    postGig: "/gig/",
    userSetup: "/user/student/isSetup",
    applyGig: "/studentGig/apply",
    student: {

    },
    client: {
        myGigs: "/gig/mine",
    },
    auth: {

    },
    shared: {

    }
}

export const basicEndpoints = [
    endpoints.clientAuth,
    endpoints.studentSignup,
    endpoints.studentLogin,
]