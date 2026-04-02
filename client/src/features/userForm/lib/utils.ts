import type { User } from "@/entities/user/model";
import type { UserFormValues } from "../model/types";

export const buildUserFormDefaultValues = (user: User): UserFormValues => ({
  lastName: user.lastName,
  firstName: user.firstName,
  middleName: user.middleName,
  dateOfBirth: user.dateOfBirth,
  gender: user.gender,
  email: user.email,
  phone: user.phone,
  status: user.status,
  maritalStatus: user.maritalStatus,
  citizenship: user.citizenship,
  birthPlace: user.birthPlace,
  snils: user.snils,
  inn: user.inn,
  bloodType: user.bloodType,
  notes: user.notes,
  address: user.address,
  registrationAddress: user.registrationAddress,
  passport: user.passport,
});
