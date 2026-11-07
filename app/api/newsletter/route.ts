import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email } = await request.json();

  if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  // JUST PUTS THE EMAIL INTO TERMINAL, CHANGE TO WHAT HOPE WANTS
  console.log('New subscriber:', email);

  return NextResponse.json({ ok: true });
}