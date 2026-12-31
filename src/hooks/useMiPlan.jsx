import { useContext } from "react";
import { MiPlanContext } from "../context/MiPlanContext";

export function useMiPlan() {
  return useContext(MiPlanContext);
}
