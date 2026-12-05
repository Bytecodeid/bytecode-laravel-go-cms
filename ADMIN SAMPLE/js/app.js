// Initialize Theme (Dark/Light mode)
(function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle
    const themeToggles = document.querySelectorAll('.theme-toggle');
    themeToggles.forEach((btn) => {
        btn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcons(isDark);
        });
    });

    function updateThemeIcons(isDark) {
        document.querySelectorAll('.theme-icon-sun').forEach((el) => {
            el.classList.toggle('hidden', !isDark);
        });
        document.querySelectorAll('.theme-icon-moon').forEach((el) => {
            el.classList.toggle('hidden', isDark);
        });
    }
    updateThemeIcons(document.documentElement.classList.contains('dark'));

    // 2. Desktop Sidebar Collapse / Expand Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            const isCollapsed = sidebar.classList.toggle('is-collapsed');
            if (isCollapsed) {
                sidebar.classList.remove('w-[290px]');
                sidebar.classList.add('w-[80px]');
                // Close any open collapse submenus
                document.querySelectorAll('.collapse-submenu').forEach((m) => m.classList.add('hidden'));
                document.querySelectorAll('.collapse-chevron').forEach((c) => c.classList.remove('rotate-90'));
            } else {
                sidebar.classList.remove('w-[80px]');
                sidebar.classList.add('w-[290px]');
            }
        });
    }

    // 3. Mobile Nav Drawer Toggle
    const mobileNavBtn = document.getElementById('mobile-nav-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileDrawerOverlay = document.getElementById('mobile-drawer-overlay');
    const mobileDrawerClose = document.getElementById('mobile-drawer-close');

    function openMobileDrawer() {
        if (!mobileDrawer) return;
        mobileDrawer.classList.remove('-translate-x-full');
        if (mobileDrawerOverlay) mobileDrawerOverlay.classList.remove('hidden');
    }

    function closeMobileDrawer() {
        if (!mobileDrawer) return;
        mobileDrawer.classList.add('-translate-x-full');
        if (mobileDrawerOverlay) mobileDrawerOverlay.classList.add('hidden');
    }

    if (mobileNavBtn) mobileNavBtn.addEventListener('click', openMobileDrawer);
    if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', closeMobileDrawer);
    if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', closeMobileDrawer);

    // 4. Collapsible Menu Items
    const collapseToggles = document.querySelectorAll('.collapse-toggle');
    collapseToggles.forEach((toggle) => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            // If sidebar is collapsed, expanding a submenu might look awkward unless handled
            const targetId = toggle.getAttribute('data-collapse-target');
            const targetMenu = document.getElementById(targetId);
            const chevron = toggle.querySelector('.collapse-chevron');

            if (targetMenu) {
                const isOpen = !targetMenu.classList.contains('hidden');
                if (isOpen) {
                    targetMenu.classList.add('hidden');
                    if (chevron) chevron.classList.remove('rotate-90');
                } else {
                    targetMenu.classList.remove('hidden');
                    if (chevron) chevron.classList.add('rotate-90');
                }
            }
        });
    });

    // 5. Dropdown Menus (User & Notification)
    const userDropdownToggle = document.getElementById('user-dropdown-toggle');
    const userDropdownMenu = document.getElementById('user-dropdown-menu');
    const notificationDropdownToggle = document.getElementById('notification-dropdown-toggle');
    const notificationDropdownMenu = document.getElementById('notification-dropdown-menu');
    const notificationBadge = document.getElementById('notification-badge');
    const markAllReadBtn = document.getElementById('mark-all-notifications-read');

    if (userDropdownToggle && userDropdownMenu) {
        userDropdownToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (notificationDropdownMenu) notificationDropdownMenu.classList.add('hidden');
            userDropdownMenu.classList.toggle('hidden');
        });
    }

    if (notificationDropdownToggle && notificationDropdownMenu) {
        notificationDropdownToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (userDropdownMenu) userDropdownMenu.classList.add('hidden');
            notificationDropdownMenu.classList.toggle('hidden');
        });
    }

    document.addEventListener('click', (e) => {
        if (
            userDropdownToggle &&
            userDropdownMenu &&
            !userDropdownToggle.contains(e.target) &&
            !userDropdownMenu.contains(e.target)
        ) {
            userDropdownMenu.classList.add('hidden');
        }
        if (
            notificationDropdownToggle &&
            notificationDropdownMenu &&
            !notificationDropdownToggle.contains(e.target) &&
            !notificationDropdownMenu.contains(e.target)
        ) {
            notificationDropdownMenu.classList.add('hidden');
        }
    });

    // Mark all notifications as read
    function checkUnreadCount() {
        const unreadDots = document.querySelectorAll('.notification-dot.bg-indigo-600');
        if (unreadDots.length === 0 && notificationBadge) {
            notificationBadge.classList.add('hidden');
        }
    }

    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.notification-item').forEach((item) => {
                item.setAttribute('data-read', 'true');
                const dot = item.querySelector('.notification-dot');
                if (dot) {
                    dot.classList.remove('bg-indigo-600');
                    dot.classList.add('bg-gray-300', 'dark:bg-gray-600');
                }
            });
            if (notificationBadge) {
                notificationBadge.classList.add('hidden');
            }
        });
    }

    // Individual notification item click
    document.querySelectorAll('.notification-item').forEach((item) => {
        item.addEventListener('click', () => {
            item.setAttribute('data-read', 'true');
            const dot = item.querySelector('.notification-dot');
            if (dot) {
                dot.classList.remove('bg-indigo-600');
                dot.classList.add('bg-gray-300', 'dark:bg-gray-600');
            }
            checkUnreadCount();
        });
    });

    // 6. Password Visibility Toggle
    const passwordToggles = document.querySelectorAll('.password-toggle-btn');
    passwordToggles.forEach((btn) => {
        btn.addEventListener('click', () => {
            const inputId = btn.getAttribute('data-target-input');
            const input = document.getElementById(inputId);
            const eyeOpen = btn.querySelector('.eye-open');
            const eyeClosed = btn.querySelector('.eye-closed');

            if (input) {
                if (input.type === 'password') {
                    input.type = 'text';
                    if (eyeOpen) eyeOpen.classList.add('hidden');
                    if (eyeClosed) eyeClosed.classList.remove('hidden');
                } else {
                    input.type = 'password';
                    if (eyeOpen) eyeOpen.classList.remove('hidden');
                    if (eyeClosed) eyeClosed.classList.add('hidden');
                }
            }
        });
    });
});
