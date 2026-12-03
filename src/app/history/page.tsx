import { SavedTitlesPage } from "@/app/components/SavedTitlesPage";
import { HISTORY_KEY } from "@/app/data/saved-titles";

export default function HistoryPage() {
  return <SavedTitlesPage title="Watch History" storageKey={HISTORY_KEY} removable />;
}
