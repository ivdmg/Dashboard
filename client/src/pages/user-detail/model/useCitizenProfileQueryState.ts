import { useParams } from "react-router-dom";
import { useGetUserQuery } from "@/entities/user";

export const useCitizenProfileQueryState = () => {
  const { id: userIdRouteParam } = useParams<{ id: string }>();
  const parsedUserId = userIdRouteParam ? Number(userIdRouteParam) : NaN;
  const shouldSkipUserFetch = !userIdRouteParam || Number.isNaN(parsedUserId);

  const userProfileQuery = useGetUserQuery(parsedUserId, {
    skip: shouldSkipUserFetch,
  });

  return {
    userIdRouteParam,
    parsedUserId,
    userProfileQuery,
    shouldSkipUserFetch,
  };
};
