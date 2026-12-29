import type { MouseEvent } from "react";
import { profile } from "../data/portfolio";
import { useIsland } from "../context/IslandContext";

/**
 * Resume button behaviour: downloads the PDF when `profile.resumeUrl` is set,
 * otherwise explains (via the Dynamic Island) how to add it.
 */
export function useResumeDownload() {
  const { notify } = useIsland();
  const available = Boolean(profile.resumeUrl);

  const onClick = (e: MouseEvent) => {
    if (available) {
      notify({ title: "Downloading résumé", message: "Your download is starting.", tone: "success", duration: 2600 });
      return;
    }
    e.preventDefault();
    notify({
      title: "Résumé not added yet",
      message: "Place a PDF in /public and set profile.resumeUrl in src/data/portfolio.ts.",
      tone: "info",
      duration: 5200,
    });
  };

  return { href: available ? profile.resumeUrl : "#", onClick, available };
}
