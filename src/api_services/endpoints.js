// @ts-check
export const endpoints = {
    clientAuth: '/user/client/signup',
    verifyOtp: '/user/otp/verify',
    finishClientAuth: '/user/client/signup/finish',
    studentSignup: '/user/student/signup',
    verifyEmailOtp: '/user/email/verify',
    studentSignupFinish: '/user/student/signup/finish',
    studentLogin: '/user/student/login',
    studentHomePageData: "/gig/scheduled",
    studentSchedule:"/gig/scheduled",
    studentPast:"/gig/past",
    studentRequest:"",
    studentApplied:"",

    gigInfo: "/gig/?id=",
    postGig: "/gig/",
    userSetup: "/user/student/isSetup",
    applyGig: "/studentGig/apply",
    student: {
        applied: '/studentGig/student/mine',
        ratings: {
            getAll: '/review?userId=',
        },
        redux: "/gig/",
        cancel: "/gig/cancel"
    },
    client: {
        myGigs: "/gig/mine",
        myGigsPage: (pageNo, limit) => `/gig/mine?pageNo=${pageNo}&limit=${limit}`,
        modifiedMyGigs: "/studentGig/client/mine",
        applicants: "/studentGig/applicants?gigId=",
        rate: "/review/submit",
        // badApplicants: "/studentGig/mine",
        hireStudent: "/gig/hire",
        notification:"/notification/list",
        clientSchedule:"/gig/scheduled",
        clientRequest:"/gig/requests",
        clientPast:"/gig/past",
        applicantInfo: (/** @type {string} */ gigId, /** @type {string} */ studentId) => `/studentGig/applicant?gigId=${gigId}&studentId=${studentId}`,
    },
    auth: {
        student: {
            studentSetup: '/user/student/setup',
            studentSetupOtp: '/user/student/setup/otp',
            studentSetupFinish: '/user/student/setup/finish'
        }
    },
    shared: {
        uploadProfilePic: '/user/profilePic',
        profileInfo: '/user/profileInfo',
        updateProfileData: '/user/profile',
        notification:"/notification/list",
    }
}

export const basicEndpoints = [
    endpoints.clientAuth,
    endpoints.studentSignup,
    endpoints.studentLogin,
]