/** Shared surface fold over one raw event log, mapped to the session-query failure taxonomy. */

import type { SessionEvent, SurfaceFoldResult } from '@deepseek-ai/dsh-session'
import { currentSessionMessageProjections } from '@deepseek-ai/dsh-session-format-catalog/message-projections'
import { foldSurface } from '@deepseek-ai/dsh-session-store'
import { SessionQueryError } from './config.ts'

/**
 * Fold one complete raw event log into its surface, reporting an unusable log
 * as `SESSION_QUERY_INVALID_SURFACE` instead of a bare fold error.
 * @param events - complete contiguous raw event log in ascending seq order.
 * @returns the folded surface nodes and replacements for those events.
 */
export function foldSessionSurface(events: readonly SessionEvent[]): SurfaceFoldResult {
  try {
    return foldSurface(events, currentSessionMessageProjections)
  } catch (error: unknown) {
    throw new SessionQueryError(
      /* v8 ignore next -- foldSurface throws Error instances */
      `invalid session surface: ${error instanceof Error ? error.message : 'unknown error'}`,
      'SESSION_QUERY_INVALID_SURFACE',
      { cause: error },
    )
  }
}
