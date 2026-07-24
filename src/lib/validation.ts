import { z } from 'zod'
import { NextResponse } from 'next/server'

// ==================== Shared enums ====================

const folderEnum = z.enum(['WORK', 'ADMINS', 'PERSONAL'])
const accountStatusEnum = z.enum(['ONLINE', 'OFFLINE', 'LIMITED', 'WARMING'])
const proxyTypeEnum = z.enum(['socks5', 'socks4', 'http', 'https'])
const taskTypeEnum = z.enum(['PARSING', 'INVITING', 'MESSAGING', 'WARMUP', 'COMMENTING'])
const taskStatusEnum = z.enum(['RUNNING', 'PAUSED', 'COMPLETED', 'ERROR'])

const id = z.string().min(1)
const nonEmpty = z.string().trim().min(1)

// ==================== Projects ====================

export const createProjectSchema = z.object({
  name: nonEmpty,
  description: z.string().nullish(),
  color: z.string().nullish(),
})

export const updateProjectSchema = z.object({
  name: nonEmpty.optional(),
  description: z.string().nullish(),
  color: z.string().optional(),
})

// ==================== Accounts ====================

export const createAccountSchema = z.object({
  phone: nonEmpty,
  name: nonEmpty,
  projectId: id,
  folder: folderEnum.optional(),
  proxyType: proxyTypeEnum.nullish(),
  proxyHost: z.string().nullish(),
  proxyPort: z.string().nullish(),
  proxyUser: z.string().nullish(),
  proxyPassword: z.string().nullish(),
  tdataPath: z.string().nullish(),
})

export const updateAccountSchema = z.object({
  name: nonEmpty.optional(),
  folder: folderEnum.optional(),
  status: accountStatusEnum.optional(),
  proxyType: proxyTypeEnum.nullish(),
  proxyHost: z.string().nullish(),
  proxyPort: z.string().nullish(),
})

// ==================== Databases ====================

export const createDatabaseSchema = z.object({
  name: nonEmpty,
  projectId: id,
  source: z.string().nullish(),
  count: z.number().int().nonnegative().nullish(),
  data: z.string().nullish(),
})

export const updateDatabaseSchema = z.object({
  name: nonEmpty.optional(),
  source: z.string().optional(),
  count: z.number().int().nonnegative().optional(),
  data: z.string().nullish(),
})

// ==================== Tasks ====================

export const createTaskSchema = z.object({
  name: nonEmpty,
  type: taskTypeEnum,
  projectId: id,
  target: z.number().int().nonnegative().optional(),
  config: z.string().nullish(),
  accountId: id.nullish(),
})

export const updateTaskSchema = z.object({
  name: nonEmpty.optional(),
  status: taskStatusEnum.optional(),
  progress: z.number().int().optional(),
  completed: z.number().int().optional(),
  target: z.number().int().optional(),
  speed: z.string().nullish(),
  eta: z.string().nullish(),
  error: z.string().nullish(),
})

// ==================== Helper ====================

type ParseResult<T> =
  | { success: true; data: T }
  | { success: false; response: NextResponse }

// Parses and validates a request body against a schema, returning a ready-made
// 400 response on failure so route handlers stay small.
export async function parseBody<T>(
  request: Request,
  schema: z.ZodType<T>,
): Promise<ParseResult<T>> {
  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return {
      success: false,
      response: NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 }),
    }
  }

  const result = schema.safeParse(raw)
  if (!result.success) {
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Validation failed', issues: result.error.issues },
        { status: 400 },
      ),
    }
  }

  return { success: true, data: result.data }
}
