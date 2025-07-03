import DashboardLayout from "../components/layout/DashboardLayout";
import { mitraNavItems } from "../lib/navigation";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { usePageVisibility } from "../hooks/usePageVisibility";
import { fetchProfileRequest } from "../store/mitra/mitraSlice";

export default function MitraPanel() {
  const dispatch = useDispatch();
  const isVisible = usePageVisibility();

  useEffect(() => {
    if (isVisible) {
      dispatch(fetchProfileRequest());
    }
  }, [isVisible, dispatch]);

  return <DashboardLayout navItems={mitraNavItems} />;
}
