import { useEffect } from "react";

import { fetchActivities } from "../store/slices/activitySlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export function useActivities(params = {}) {
  const dispatch = useAppDispatch();
  const { items, count, status, error } = useAppSelector((state) => state.activities);

  useEffect(() => {
    dispatch(fetchActivities(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  return { activities: items, count, status, error };
}
