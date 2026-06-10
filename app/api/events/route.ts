import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request?.nextUrl?.searchParams
  const text = searchParams?.get('text') ?? ''
  const year = searchParams?.get('year') ?? ''
  const month = searchParams?.get('month') ?? ''
  const day = searchParams?.get('day') ?? ''

  if (!text && !year) {
    return NextResponse.json(
      { error: 'Se requiere al menos un parámetro de búsqueda.' },
      { status: 400 }
    )
  }

  const apiKey = process.env.API_NINJAS_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'API key no configurada.' },
      { status: 500 }
    )
  }

  try {
    const params = new URLSearchParams()
    if (text) params.set('text', text)
    if (year) params.set('year', year)
    if (month) params.set('month', month)
    if (day) params.set('day', day)

    const response = await fetch(
      `https://api.api-ninjas.com/v1/historicalevents?${params.toString()}`,
      {
        headers: {
          'X-Api-Key': apiKey,
        },
        cache: 'no-store',
      }
    )

    if (!response?.ok) {
      return NextResponse.json(
        { error: `Error de la API externa: ${response?.status}` },
        { status: response?.status ?? 500 }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Error fetching historical events:', error)
    return NextResponse.json(
      { error: 'Error al consultar eventos históricos.' },
      { status: 500 }
    )
  }
}
