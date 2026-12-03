import { SavedTitlesPage } from "@/app/components/SavedTitlesPage";
import { WATCH_LATER_KEY } from "@/app/data/saved-titles";

export default function WatchLaterPage() {
  return <SavedTitlesPage title="Watch Later" storageKey={WATCH_LATER_KEY} removable />;
}
