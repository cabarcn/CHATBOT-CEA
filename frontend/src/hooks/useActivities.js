import { useEffect } from "react";

import { fetchActivities, fetchCategories } from "../store/slices/activitySlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export function useActivities(params = {}) {
  const dispatch = useAppDispatch();
  const { items, count, categories, status, error } = useAppSelector((state) => state.activities);

  useEffect(() => {
    dispatch(fetchActivities(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);

  return { activities: items, count, categories, status, error };
}
