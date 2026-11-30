import OccasionView from "@/components/OccasionView";
import { OCCASIONS_DATA } from "@/data/occasions";

export default function SalidaCasualPage() {
  return <OccasionView occasion={OCCASIONS_DATA["salida-casual"]} />;
}
