export type {
  Address,
  Passport,
  FamilyMember,
  Education,
  WorkRecord,
  Gender,
  UserStatus,
  User,
  AgeGroup,
  CityDistribution,
  MonthlyRegistration,
  DashboardStats,
  UsersResponse,
  UsersQueryParams,
} from "./model";
export {
  userApi,
  useGetUsersQuery,
  useGetUserQuery,
  useUpdateUserMutation,
  useGetStatsQuery,
} from "./api";
