// Di api/register.js
export async function registerUser(data: any) {
  const endpoint = data.role === 'HRD' ? '/register/hrd' : '/register/society';
  const url = `${process.env.NEXT_PUBLIC_API_URL}/Job-Seeker/api/v1${endpoint}`;
  
  console.log('Calling API:', url);
  console.log('Data being sent:', data);
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    credentials: 'include',
  });

  console.log('Response status:', res.status);
  
  if (!res.ok) {
    const error = await res.json();
    console.error('API Error:', error);
    throw new Error(error.message || 'Gagal mendaftar');
  }

  return res.json();
}