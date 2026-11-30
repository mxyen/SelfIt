import OccasionView from "@/components/OccasionView";
import { OCCASIONS_DATA } from "@/data/occasions";

export default function EventoFormalPage() {
  return <OccasionView occasion={OCCASIONS_DATA["evento-formal"]} />;
}
