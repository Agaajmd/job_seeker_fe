import { useMutation } from '@tanstack/react-query'
import { registerUser } from '../api/register'

export function useRegister() {
  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      console.log('Registration successful:', data)
    },
    onError: (error) => {
      console.error('Registration failed:', error)
    }
  })
}