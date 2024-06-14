// @ts-check
export const endpoints = {
    clientAuth: "/user/client/signup",
    closeAccount: "/user/account/close",
    verifyOtp: "/user/otp/verify",
    finishClientAuth: "/user/client/signup/finish",
    studentSignup: "/user/student/signup",
    verifyEmailOtp: "/user/email/verify",
    studentSignupFinish: "/user/student/signup/finish",
    studentLogin: "/user/student/login",
    requestResetPassword: "/user/student/request-reset-password",
    verifyResetPasswordOTP: "/user/student/verify-reset-password-otp",
    resetPassword: "/user/student/reset-password",
    studentHomePageData: "/gig/",
    studentSchedule: "/gig/scheduled",
    studentPast: "/gig/past",
    studentRequest: "",
    studentApplied: "",

    checkVersion: "/version?deviceType=",
    gigInfo: "/gig/?id=",
    postGig: "/gig/",
    putGig: "/gig?id=",
    unlistGig: "/gig/unlist",
    completeGig: "/gig/mark-complete",
    userSetup: "/user/student/isSetup",
    applyGig: "/studentGig/apply",
    student: {
        applied: "/studentGig/student/mine",
        ratings: {
            getAll: "/review?userId=",
        },
        redux: "/gig/",
        cancel: "/gig/cancel",
        scheduled: "/gig/scheduled",
        pending: "/gig/requests",
        past: "/gig/past",
    },
    client: {
        myGigs: "/gig/mine",
        cancel: "/gig/cancel",
        myGigsPage: (pageNo, limit) =>
            `/gig/mine?pageNo=${pageNo}&limit=${limit}`,
        modifiedMyGigs: "/studentGig/client/mine",
        applicants: "/studentGig/applicants?gigId=",
        rate: "/review/submit",
        // badApplicants: "/studentGig/mine",
        hireStudent: "/gig/hire",
        clientGigs: "/gig/client/home",
        clientSchedule: "/gig/scheduled",
        clientRequest: "/gig/requests",
        clientPast: "/gig/past",
        reschedule: "/gig/reschedule",
        applicantInfo: (
            /** @type {string} */ gigId,
            /** @type {string} */ studentId
        ) => `/studentGig/applicant?gigId=${gigId}&studentId=${studentId}`,
    },
    auth: {
        student: {
            studentSetup: "/user/student/setup",
            studentSetupOtp: "/user/student/setup/otp",
            studentSetupFinish: "/user/student/setup/finish",
        },
    },
    shared: {
        uploadProfilePic: "/user/profilePic",
        profileInfo: "/user/profileInfo",
        updateProfileData: "/user/profile",
        notification: "/notification/list",
        readNotification: "notification/read-notification",
        pushNotification: "/user/push/add",
        notificationEnabled: "/user/push/enable",
        sendChatNotification: "/notification/chat-push"
    },
};

/* 
Request body  {
		senderId: Joi.string().required(),
		receiverId: Joi.string().required(),
		title: Joi.string().required(),
		message: Joi.string().required(),
		notificationType: Joi.string().required(),
		otherData: Joi.object().required()
	}
UniGiig: POST /notification/chat-push*/

export const basicEndpoints = [
    endpoints.clientAuth,
    endpoints.studentSignup,
    endpoints.studentLogin,
    endpoints.requestResetPassword,
    endpoints.verifyResetPasswordOTP,
    endpoints.resetPassword,
];

export const antiToastEndpoints = [endpoints.studentLogin];
