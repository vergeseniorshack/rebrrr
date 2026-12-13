// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { PositionView } from "@/components/position/PositionView";
import { Page } from "@/components/ui";

export const metadata: Metadata = { title: "Position" };

/** `/position#<vaultId>`: the vault id stays in the fragment, out of the host's logs (M-6). */
export default function PositionPage() {
  return (
    <Page title="Your loan">
      <PositionView />
    </Page>
  );
}
