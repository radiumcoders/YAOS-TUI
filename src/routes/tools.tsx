import { createFileRoute } from '@tanstack/react-router'
import { TextAttributes } from "@opentui/core";
export const Route = createFileRoute('/tools')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <box flexDirection="column" flexGrow={1}>
      <text fg="cyan" attributes={TextAttributes.BOLD} marginBottom={1}>
        TOOLS
      </text>
      <text>
        This is a terminal application built with OpenTUI and TanStack Router.
      </text>
    </box>
  );
}
