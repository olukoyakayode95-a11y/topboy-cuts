import { ref, watch, onMounted } from 'vue'

const isDark = ref(true)

export function useTheme() {
    const toggleTheme = () => {
        isDark.value = !isDark.value
        applyTheme()
        localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    }

    const applyTheme = () => {
        if (isDark.value) {
            document.documentElement.setAttribute('data-theme', 'dark')
        } else {
            document.documentElement.setAttribute('data-theme', 'light')
        }
    }

    const initTheme = () => {
        const saved = localStorage.getItem('theme')
        if (saved) {
            isDark.value = saved === 'dark'
        }
        applyTheme()
    }

    return { isDark, toggleTheme, initTheme }
}
