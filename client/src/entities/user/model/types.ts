export type Address = {
  city: string;
  street: string;
  building: string;
  apartment: string;
  zipCode: string;
  region: string;
};

export type Passport = {
  series: string;
  number: string;
  issuedBy: string;
  issuedDate: string;
  departmentCode: string;
};

export type FamilyMember = {
  id: number;
  relation: string;
  lastName: string;
  firstName: string;
  middleName: string;
  dateOfBirth: string;
  phone: string;
};

export type Education = {
  id: number;
  institution: string;
  degree: string;
  specialization: string;
  yearStart: number;
  yearEnd: number;
  diplomaNumber: string;
};

export type WorkRecord = {
  id: number;
  company: string;
  position: string;
  department: string;
  startDate: string;
  endDate: string | null;
  salary: number;
  isCurrentJob: boolean;
};

export type Gender = "male" | "female";
export type UserStatus = "active" | "inactive";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  middleName: string;
  dateOfBirth: string;
  gender: Gender;
  email: string;
  phone: string;
  status: UserStatus;
  maritalStatus: string;
  citizenship: string;
  birthPlace: string;

  address: Address;
  registrationAddress: Address;
  passport: Passport;

  snils: string;
  inn: string;
  militaryStatus: string | null;
  bloodType: string;
  hasDisability: boolean;
  disabilityGroup: number | null;

  family: FamilyMember[];
  education: Education[];
  work: WorkRecord[];

  registrationDate: string;
  lastUpdated: string;
  notes: string;
};

export type AgeGroup = {
  group: string;
  count: number;
};

export type CityDistribution = {
  city: string;
  count: number;
};

export type MonthlyRegistration = {
  month: string;
  count: number;
};

export type DashboardStats = {
  total: number;
  active: number;
  inactive: number;
  genderDistribution: { male: number; female: number };
  ageGroups: AgeGroup[];
  cityDistribution: CityDistribution[];
  monthlyRegistrations: MonthlyRegistration[];
  averageAge: number;
  withFamily: number;
  withEducation: number;
  employed: number;
};

export type UsersResponse = {
  data: User[];
  total: number;
};

export type UsersQueryParams = {
  _page?: number;
  _limit?: number;
  _sort?: string;
  _order?: "asc" | "desc";
  q?: string;
  search?: string;
  gender?: Gender | "";
  status?: UserStatus | "";
};
