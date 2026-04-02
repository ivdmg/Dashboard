import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/widgets/header";
import { UserForm } from "@/features/userForm";
import { Button, ErrorMessage } from "@/shared/ui";
import { useCitizenProfileQueryState } from "../model/useCitizenProfileQueryState";
import { CitizenEducationSection } from "./CitizenEducationSection";
import { CitizenFamilyMembersSection } from "./CitizenFamilyMembersSection";
import { CitizenProfileSummaryBanner } from "./CitizenProfileSummaryBanner";
import { CitizenWorkHistorySection } from "./CitizenWorkHistorySection";
import { UserDetailLoadingSkeleton } from "./UserDetailLoadingSkeleton";

export const UserDetailPage = () => {
  const navigate = useNavigate();
  const { userProfileQuery } = useCitizenProfileQueryState();
  const {
    data: citizenProfile,
    isLoading: isCitizenProfileLoading,
    isError: isCitizenProfileError,
    refetch: refetchCitizenProfile,
  } = userProfileQuery;

  if (isCitizenProfileLoading) return <UserDetailLoadingSkeleton />;
  if (isCitizenProfileError || !citizenProfile) {
    return (
      <div className="h-full overflow-y-auto">
        <Header title="Карточка" />
        <div className="p-6">
          <ErrorMessage
            message="Не удалось загрузить данные"
            onRetry={refetchCitizenProfile}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <Header
        title={`${citizenProfile.lastName} ${citizenProfile.firstName} ${citizenProfile.middleName}`}
      />
      <div className="p-6 space-y-5">
        <Button variant="ghost" size="sm" onClick={() => navigate("/users")}>
          <ArrowLeft className="h-4 w-4" /> Назад
        </Button>

        <CitizenProfileSummaryBanner citizenProfile={citizenProfile} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2">
            <UserForm user={citizenProfile} />
          </div>
          <div className="space-y-5">
            <CitizenFamilyMembersSection members={citizenProfile.family} />
            <CitizenEducationSection records={citizenProfile.education} />
            <CitizenWorkHistorySection records={citizenProfile.work} />
          </div>
        </div>
      </div>
    </div>
  );
};
