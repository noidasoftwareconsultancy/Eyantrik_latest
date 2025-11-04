import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      )
    }

    // Connect to MongoDB
    const client = await clientPromise
    const db = client.db('yantrik')
    const collection = db.collection('newsletter')

    // Check if email already exists
    const existingSubscriber = await collection.findOne({ email })
    
    if (existingSubscriber) {
      return NextResponse.json(
        { error: 'Email already subscribed' },
        { status: 409 }
      )
    }

    // Insert the newsletter subscription
    const result = await collection.insertOne({
      email,
      subscribedAt: new Date(),
      status: 'active'
    })

    return NextResponse.json(
      { 
        message: 'Successfully subscribed to newsletter',
        id: result.insertedId
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}