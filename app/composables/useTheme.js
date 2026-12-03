export function useTheme() {
  const themeCookie = useCookie('theme', {
    default: () => 'dark',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/'
  })

  const isLight = useState('theme-light', () => themeCookie.value === 'light')

  const setTheme = (light) => {
    isLight.value = light
    themeCookie.value = light ? 'light' : 'dark'
  }

  const toggleTheme = () => setTheme(!isLight.value)

  return { isLight, setTheme, toggleTheme }
}
