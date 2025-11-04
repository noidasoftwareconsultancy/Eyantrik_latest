import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, company, phone, service, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Connect to MongoDB
    const client = await clientPromise
    const db = client.db('yantrik')
    const collection = db.collection('contacts')

    // Insert the contact form data
    const result = await collection.insertOne({
      name,
      email,
      company: company || '',
      phone: phone || '',
      service: service || '',
      message,
      createdAt: new Date(),
      status: 'new'
    })

    // Here you could also send an email notification
    // await sendEmailNotification(body)

    return NextResponse.json(
      { 
        message: 'Contact form submitted successfully',
        id: result.insertedId
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error submitting contact form:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('yantrik')
    const collection = db.collection('contacts')

    // Get recent contacts (for admin dashboard)
    const contacts = await collection
      .find({})
      .sort({ createdAt: -1 })
      .limit(10)
      .toArray()

    return NextResponse.json({ contacts })

  } catch (error) {
    console.error('Error fetching contacts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}