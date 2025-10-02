import { ref, computed } from 'vue'

// Sidebar states: 'expanded', 'collapsed', 'hidden'
export type SidebarState = 'expanded' | 'collapsed' | 'hidden'

const sidebarState = ref<SidebarState>('expanded')
const isHovering = ref(false)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)

export const useSidebar = () => {
    // Computed properties
    const isExpanded = computed(() => sidebarState.value === 'expanded')
    const isCollapsed = computed(() => sidebarState.value === 'collapsed')
    const isHidden = computed(() => sidebarState.value === 'hidden')

    // Show expanded sidebar when hovering over collapsed sidebar
    const shouldShowExpanded = computed(() =>
        isExpanded.value || (isCollapsed.value && isHovering.value)
    )

    // Sidebar width based on state
    const sidebarWidth = computed(() => {
        if (isHidden.value) return 0
        if (isCollapsed.value && !isHovering.value) return 70
        return 260
    })

    // Actions
    const toggleSidebar = () => {
        console.log('Toggle sidebar called', {
            windowWidth: windowWidth.value,
            currentState: sidebarState.value,
            isHidden: isHidden.value,
            isExpanded: isExpanded.value
        })

        // Desktop behavior: toggle between expanded and collapsed
        if (windowWidth.value >= 1024) {
            sidebarState.value = isExpanded.value ? 'collapsed' : 'expanded'
        }
        // Mobile behavior: toggle between hidden and expanded
        else {
            sidebarState.value = isHidden.value ? 'expanded' : 'hidden'
        }

        console.log('New sidebar state:', sidebarState.value)
    }

    const setSidebarState = (state: SidebarState) => {
        sidebarState.value = state
    }

    const setHovering = (hovering: boolean) => {
        isHovering.value = hovering
    }

    // Initialize sidebar state based on screen size
    const initializeSidebar = () => {
        windowWidth.value = window.innerWidth
        if (windowWidth.value < 1024) {
            sidebarState.value = 'hidden'
        } else {
            sidebarState.value = 'expanded'
        }
    }

    // Handle window resize
    const handleResize = () => {
        windowWidth.value = window.innerWidth
        if (windowWidth.value < 1024) {
            if (sidebarState.value === 'collapsed') {
                sidebarState.value = 'hidden'
            }
        } else {
            if (sidebarState.value === 'hidden') {
                sidebarState.value = 'expanded'
            }
        }
    }

    return {
        // State
        sidebarState,
        isHovering,
        windowWidth,

        // Computed
        isExpanded,
        isCollapsed,
        isHidden,
        shouldShowExpanded,
        sidebarWidth,

        // Actions
        toggleSidebar,
        setSidebarState,
        setHovering,
        initializeSidebar,
        handleResize
    }
}
