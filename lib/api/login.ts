export async function loginUser(data: any) {
  // Sesuaikan endpoint login berdasarkan role
  const endpoint = data.role === 'HRD' ? '/login/hrd' : '/login/society';
  const url = `${process.env.NEXT_PUBLIC_API_URL}/Job-Seeker/api/v1${endpoint}`;
  
  console.log('Calling API:', url);
  console.log('Data being sent:', data);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username: data.username,
      email: data.email,       // atau username
      password: data.password
    }),
    credentials: 'include', // kalau pakai cookie/session
  });

  console.log('Response status:', res.status);

  if (!res.ok) {
    const error = await res.json();
    console.error('API Error:', error);
    throw new Error(error.message || 'Gagal login');
  }

  return res.json(); // biasanya berisi token + data user
}