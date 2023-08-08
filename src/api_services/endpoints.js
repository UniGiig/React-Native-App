// @ts-check
export const endpoints = {
    clientAuth: '/user/client/signup',
    verifyOtp: '/user/otp/verify',
    finishClientAuth: '/user/client/signup/finish',
    studentSignup: '/user/student/signup',
    verifyEmailOtp: '/user/email/verify',
    studentSignupFinish: '/user/student/signup/finish',
    studentLogin: '/user/student/login',
    studentHomePageData: "/gig/",
    gigInfo: "/gig/?id=",
    postGig: "/gig/",
    userSetup: "/user/student/isSetup",
    applyGig: "/studentGig/apply",
    student: {
        applied: '/studentGig/student/mine'
    },
    client: {
        myGigs: "/gig/mine",
        modifiedMyGigs: "/studentGig/client/mine",
        applicants: "/studentGig/applicants?gigId=",
        // badApplicants: "/studentGig/mine",
        hireStudent: "/gig/hire"
    },
    auth: {
        student: {
            studentSetup: '/user/student/setup',
            studentSetupOtp: '/user/student/setup/otp',
            studentSetupFinish: '/user/student/setup/finish'
        }
    },
    shared: {

    }
}

export const basicEndpoints = [
    endpoints.clientAuth,
    endpoints.studentSignup,
    endpoints.studentLogin,
]