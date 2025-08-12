import { useMutation } from '@tanstack/react-query'
import { loginUser } from '../api/login'

export function useLogin() {
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log('Login successful:', data)
    },
    onError: (error) => {
      console.error('Login failed:', error)
    }
  })
}
