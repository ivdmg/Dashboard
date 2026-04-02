import type {
  Education,
  FamilyMember,
  WorkRecord,
} from "@/entities/user/model";

export type FamilyMembersSectionProps = { members: FamilyMember[] };

export type EducationRecordsSectionProps = { records: Education[] };

export type WorkRecordsSectionProps = { records: WorkRecord[] };
