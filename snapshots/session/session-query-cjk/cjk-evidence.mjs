/** Fixed-time live Session evidence for the CJK search snapshot. */
import { buildSessionHeader, SessionId, SessionSeq } from '@deepseek-ai/dsh-session'
import { createUserMessage } from '@deepseek-ai/dsh-llm'

export const name = 'cjk-evidence'
export const inject = ['sessions', 'sessionData']

/**
 * Seed deterministic search evidence owned by this scenario's plugin fiber.
 * @param {import('@deepseek-ai/cordis').Context} ctx - composition context.
 */
export async function apply(ctx) {
  const id = SessionId('cjk-evidence')
  const data = await ctx.sessionData.create(
    buildSessionHeader(id, { createdAt: 0, cwd: process.cwd() }),
    {
      seed: [{
        type: 'user/message', seq: SessionSeq(0), time: 0,
        data: createUserMessage({ content: [{ type: 'text', text: '今天遇到内存溢出的问题' }],
          source: { kind: 'user' } }),
        surfaceOp: 'append',
      }],
    },
  )
  const session = ctx.sessions.prepare(data, { mode: 'create' })
  await data.flush()
  const detach = ctx.sessions.enter(session)
  ctx.effect(() => async () => {
    await data.close()
    detach()
  })
  ctx.sessions.announce(session)
}
