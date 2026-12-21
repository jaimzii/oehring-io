// PostHog: pageviews and routes only. No cookies, no storage, no autocapture, no replay.
// Skipped on the preview deploy (PUBLIC_PREVIEW=1) and when the browser sends Do Not Track.
import posthog from 'posthog-js';

if (import.meta.env.PUBLIC_PREVIEW !== '1') {
  posthog.init('phc_CaWiaKbqQHM75rLqARbHBKQ28SdchiAXwWrGQDmsb4Bo', {
    api_host: 'https://us.i.posthog.com',
    persistence: 'memory',
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
    respect_dnt: true,
  });
}
