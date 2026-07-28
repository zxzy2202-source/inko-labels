"use client";

import type { ComponentProps, MouseEvent } from "react";
import Link from "next/link";
import { pushAnalyticsEvent, type AnalyticsProperties } from "@/lib/analytics";

type TrackedLinkProps = ComponentProps<typeof Link> & {
  eventName: string;
  eventProperties?: AnalyticsProperties;
};

export default function TrackedLink({ eventName, eventProperties, onClick, ...props }: TrackedLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    pushAnalyticsEvent(eventName, eventProperties);
    onClick?.(event);
  }

  return <Link {...props} onClick={handleClick} />;
}
