'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { clients, deposits, payments } from '@/lib/db/schema'
import { and, eq, desc, sql } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

// Client Actions
export async function createClient(data: {
  name: string
  phoneNumber: string
  idNumber?: string
  location?: string
}) {
  const userId = await getUserId()

  const result = await db
    .insert(clients)
    .values({
      userId,
      name: data.name,
      phoneNumber: data.phoneNumber,
      idNumber: data.idNumber,
      location: data.location,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning()

  revalidatePath('/clients')
  revalidatePath('/dashboard')
  return result[0]
}

export async function getClients() {
  const userId = await getUserId()

  return db
    .select()
    .from(clients)
    .where(eq(clients.userId, userId))
    .orderBy(desc(clients.createdAt))
}

export async function updateClient(
  id: number,
  data: {
    name?: string
    phoneNumber?: string
    idNumber?: string
    location?: string
  }
) {
  const userId = await getUserId()

  const result = await db
    .update(clients)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(and(eq(clients.id, id), eq(clients.userId, userId)))
    .returning()

  revalidatePath('/clients')
  revalidatePath('/dashboard')
  return result[0]
}

export async function deleteClient(id: number) {
  const userId = await getUserId()

  await db
    .delete(clients)
    .where(and(eq(clients.id, id), eq(clients.userId, userId)))

  revalidatePath('/clients')
  revalidatePath('/dashboard')
}

// Deposit Actions
export async function createDeposit(data: {
  clientId: number
  amount: string
}) {
  const userId = await getUserId()

  const result = await db
    .insert(deposits)
    .values({
      userId,
      clientId: data.clientId,
      amount: data.amount,
      depositDate: new Date(),
      status: 'pending',
      createdAt: new Date(),
    })
    .returning()

  revalidatePath('/dashboard')
  return result[0]
}

export async function getDeposits() {
  const userId = await getUserId()

  return db
    .select()
    .from(deposits)
    .where(eq(deposits.userId, userId))
    .orderBy(desc(deposits.depositDate))
}

export async function getClientDeposits(clientId: number) {
  const userId = await getUserId()

  return db
    .select()
    .from(deposits)
    .where(and(eq(deposits.clientId, clientId), eq(deposits.userId, userId)))
    .orderBy(desc(deposits.depositDate))
}

// Payment Actions
export async function createPayment(data: {
  depositId: number
  amount: string
  paymentMethod: string
  notes?: string
}) {
  const userId = await getUserId()

  const result = await db
    .insert(payments)
    .values({
      userId,
      depositId: data.depositId,
      amount: data.amount,
      paymentMethod: data.paymentMethod,
      paymentDate: new Date(),
      paymentTime: new Date(),
      notes: data.notes,
      createdAt: new Date(),
    })
    .returning()

  // Mark deposit as received
  await db
    .update(deposits)
    .set({ status: 'received' })
    .where(eq(deposits.id, data.depositId))

  revalidatePath('/dashboard')
  return result[0]
}

export async function getPayments() {
  const userId = await getUserId()

  return db
    .select()
    .from(payments)
    .where(eq(payments.userId, userId))
    .orderBy(desc(payments.paymentDate))
}

export async function getDepositPayments(depositId: number) {
  const userId = await getUserId()

  return db
    .select()
    .from(payments)
    .where(and(eq(payments.depositId, depositId), eq(payments.userId, userId)))
    .orderBy(desc(payments.paymentDate))
}

// Dashboard Statistics
export async function getDashboardStats() {
  const userId = await getUserId()

  const allDeposits = await db
    .select()
    .from(deposits)
    .where(eq(deposits.userId, userId))

  const allPayments = await db
    .select()
    .from(payments)
    .where(eq(payments.userId, userId))

  const totalDeposited = allDeposits.reduce(
    (sum, d) => sum + parseFloat(d.amount as string),
    0
  )

  const totalReceived = allPayments.reduce(
    (sum, p) => sum + parseFloat(p.amount as string),
    0
  )

  const totalPending = totalDeposited - totalReceived
  const totalClients = await db
    .select({ count: sql`count(*)` })
    .from(clients)
    .where(eq(clients.userId, userId))

  const pendingDeposits = allDeposits.filter((d) => d.status === 'pending').length

  return {
    totalDeposited,
    totalReceived,
    totalPending,
    totalClients: parseInt(totalClients[0]?.count as string) || 0,
    pendingDeposits,
  }
}
