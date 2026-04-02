import type { InferType } from "yup";
import * as yup from "yup";

export const userFormSchema = yup.object({
  lastName: yup
    .string()
    .required("Фамилия обязательна")
    .min(2, "Минимум 2 символа"),
  firstName: yup
    .string()
    .required("Имя обязательно")
    .min(2, "Минимум 2 символа"),
  middleName: yup.string().default(""),
  dateOfBirth: yup.string().required("Укажите дату рождения"),
  gender: yup.string().oneOf(["male", "female"]).required("Укажите пол"),
  email: yup.string().email("Некорректный email").required("Email обязателен"),
  phone: yup.string().required("Телефон обязателен"),
  status: yup.string().oneOf(["active", "inactive"]).required(),
  maritalStatus: yup.string().default(""),
  citizenship: yup.string().default("Российская Федерация"),
  birthPlace: yup.string().default(""),
  snils: yup.string().default(""),
  inn: yup.string().default(""),
  bloodType: yup.string().default(""),
  notes: yup.string().default(""),

  address: yup.object({
    city: yup.string().default(""),
    street: yup.string().default(""),
    building: yup.string().default(""),
    apartment: yup.string().default(""),
    zipCode: yup.string().default(""),
    region: yup.string().default(""),
  }),

  registrationAddress: yup.object({
    city: yup.string().default(""),
    street: yup.string().default(""),
    building: yup.string().default(""),
    apartment: yup.string().default(""),
    zipCode: yup.string().default(""),
    region: yup.string().default(""),
  }),

  passport: yup.object({
    series: yup.string().default(""),
    number: yup.string().default(""),
    issuedBy: yup.string().default(""),
    issuedDate: yup.string().default(""),
    departmentCode: yup.string().default(""),
  }),
});

export type UserFormValues = InferType<typeof userFormSchema>;
