import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Save, Loader2 } from "lucide-react";
import type { User } from "@/entities/user/model";
import { useUpdateUserMutation } from "@/entities/user";
import { userFormSchema, type UserFormValues } from "../model/types";
import { Input, Select, Button, CardTitle } from "@/shared/ui";
import { buildUserFormDefaultValues } from "../lib/utils";

const sectionCardClassName =
  "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5";

const genderSelectOptions = [
  { value: "male", label: "Мужской" },
  { value: "female", label: "Женский" },
];

const statusSelectOptions = [
  { value: "active", label: "Активный" },
  { value: "inactive", label: "Неактивный" },
];

const maritalStatusSelectOptions = [
  { value: "Холост/не замужем", label: "Холост/не замужем" },
  { value: "Женат/замужем", label: "Женат/замужем" },
  { value: "Разведён(а)", label: "Разведён(а)" },
  { value: "Вдовец/вдова", label: "Вдовец/вдова" },
];

const bloodTypeSelectOptions = [
  { value: "I (O)", label: "I (O)" },
  { value: "II (A)", label: "II (A)" },
  { value: "III (B)", label: "III (B)" },
  { value: "IV (AB)", label: "IV (AB)" },
];

type UserFormProps = { user: User };

export const UserForm = ({ user }: UserFormProps) => {
  const [persistUserChanges, { isLoading: isSaveInProgress }] =
    useUpdateUserMutation();
  const {
    register,
    handleSubmit,
    formState: { errors: fieldErrors, isDirty: formHasUnsavedChanges },
  } = useForm<UserFormValues>({
    resolver: yupResolver(userFormSchema),
    defaultValues: buildUserFormDefaultValues(user),
  });

  const submitEditedUser = async (formValues: UserFormValues) => {
    await persistUserChanges({ id: user.id, data: formValues });
  };

  return (
    <form onSubmit={handleSubmit(submitEditedUser)} className="space-y-5">
      <div className={sectionCardClassName}>
        <CardTitle>Основные сведения</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Фамилия"
            {...register("lastName")}
            error={fieldErrors.lastName?.message}
          />
          <Input
            label="Имя"
            {...register("firstName")}
            error={fieldErrors.firstName?.message}
          />
          <Input
            label="Отчество"
            {...register("middleName")}
            error={fieldErrors.middleName?.message}
          />
          <Input
            label="Дата рождения"
            type="date"
            {...register("dateOfBirth")}
            error={fieldErrors.dateOfBirth?.message}
          />
          <Select
            label="Пол"
            options={genderSelectOptions}
            {...register("gender")}
            error={fieldErrors.gender?.message}
          />
          <Select
            label="Статус"
            options={statusSelectOptions}
            {...register("status")}
            error={fieldErrors.status?.message}
          />
          <Select
            label="Семейное положение"
            options={maritalStatusSelectOptions}
            placeholder="Не указано"
            {...register("maritalStatus")}
          />
          <Input label="Гражданство" {...register("citizenship")} />
          <Input label="Место рождения" {...register("birthPlace")} />
        </div>
      </div>

      <div className={sectionCardClassName}>
        <CardTitle>Документы</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Паспорт: серия" {...register("passport.series")} />
          <Input label="Паспорт: номер" {...register("passport.number")} />
          <Input label="Кем выдан" {...register("passport.issuedBy")} />
          <Input
            label="Дата выдачи"
            type="date"
            {...register("passport.issuedDate")}
          />
          <Input
            label="Код подразделения"
            {...register("passport.departmentCode")}
          />
          <Input label="СНИЛС" {...register("snils")} />
          <Input label="ИНН" {...register("inn")} />
          <Select
            label="Группа крови"
            options={bloodTypeSelectOptions}
            placeholder="Не указано"
            {...register("bloodType")}
          />
        </div>
      </div>

      <div className={sectionCardClassName}>
        <CardTitle>Контактные данные</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Email"
            type="email"
            {...register("email")}
            error={fieldErrors.email?.message}
          />
          <Input
            label="Телефон"
            {...register("phone")}
            error={fieldErrors.phone?.message}
          />
        </div>
      </div>

      <div className={sectionCardClassName}>
        <CardTitle>Адрес проживания</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Город" {...register("address.city")} />
          <Input label="Улица" {...register("address.street")} />
          <Input label="Дом" {...register("address.building")} />
          <Input label="Квартира" {...register("address.apartment")} />
          <Input label="Индекс" {...register("address.zipCode")} />
          <Input label="Регион" {...register("address.region")} />
        </div>
      </div>

      <div className={sectionCardClassName}>
        <CardTitle>Адрес регистрации</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Город" {...register("registrationAddress.city")} />
          <Input label="Улица" {...register("registrationAddress.street")} />
          <Input label="Дом" {...register("registrationAddress.building")} />
          <Input
            label="Квартира"
            {...register("registrationAddress.apartment")}
          />
          <Input label="Индекс" {...register("registrationAddress.zipCode")} />
          <Input label="Регион" {...register("registrationAddress.region")} />
        </div>
      </div>

      <div className={sectionCardClassName}>
        <CardTitle>Дополнительно</CardTitle>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-400">
            Примечания
          </label>
          <textarea
            {...register("notes")}
            rows={3}
            className="w-full px-3 py-2 text-sm rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:focus:ring-neutral-600 resize-none"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={!formHasUnsavedChanges}
          loading={isSaveInProgress}
        >
          {isSaveInProgress ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Сохранить
        </Button>
      </div>
    </form>
  );
};
