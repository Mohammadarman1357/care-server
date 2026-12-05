import mongoose from 'mongoose'
import { MongoClient } from 'mongodb'
import { env } from './env.js'

let mongoClient = null
let nativeDb = null

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1 && nativeDb) {
    return { mongoose, db: nativeDb }
  }

  await mongoose.connect(env.mongodbUri)

  if (!mongoClient) {
    mongoClient = new MongoClient(env.mongodbUri)
    await mongoClient.connect()
  }

  nativeDb = mongoClient.db()
  return { mongoose, db: nativeDb }
}

export function getNativeDb() {
  if (!nativeDb) {
    throw new Error('Database not initialized. Call connectDatabase() first.')
  }
  return nativeDb
}
