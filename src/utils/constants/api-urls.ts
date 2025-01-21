export enum UserAccountApi {
  GET_ACCOUNT_DETAILS = '/user/get-account-details',
  UPDATE_ACCOUNT_DETAILS = '/user/update-account-details',
  ADD_AVATAR = '/user/add-avatar',
  DELETE_AVATAR = '/user/delete-avatar',
}

export enum FamilyMembersApi {
  GET_FAMILY_MEMBERS = '/family-member/get-family-members',
  CREATE_FAMILY_MEMBER = '/family-member/create-family-member',
  UPDATE_FAMILY_MEMBER = '/family-member/update-family-member',
  DELETE_FAMILY_MEMBER = '/family-member/delete-family-member/',
}

export enum SubscriptionApi {
  CHECK_USER_SMEX_SUBSCRIPTION = '/subscription/check-user-smex-subscriptions',
  GET_PRICING_PLANS = '/plans',
}

export enum StripeApi {
  CHECKOUT_SESSION = '/stripe/checkout-session',
}
