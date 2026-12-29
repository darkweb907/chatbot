import { useEffect, useState } from 'react'
import { AuthModal } from './components/auth/AuthModal'
import { CampaignCard } from './components/CampaignCard'
import { DesktopSidebar } from './components/DesktopSidebar'
import { Header } from './components/Header'
import { Wallpaper } from './components/Wallpaper'

function App() {
  const [menuView, setMenuView] = useState(null) // null | 'main' | 'socials'
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        if (isAuthOpen) {
          setIsAuthOpen(false)
        } else if (menuView) {
          setMenuView(null)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAuthOpen, menuView])

  function handleMenuToggle() {
    setMenuView((prev) => (prev ? null : 'main'))
  }

  function handleMenuSelect(label) {
    setMenuView(null)
    setToast(`${label} selected`)
  }

  function handleOpenAuth() {
    setMenuView(null)
    setIsAuthOpen(true)
  }

  return (
    <div
      className="flex h-[100dvh] w-full overflow-hidden bg-black text-white"
      data-node-id="3:85"
      data-name="Web app"
    >
      <DesktopSidebar
        onOpenLogin={handleOpenAuth}
        currentUser={currentUser}
      />

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-black">
        <Wallpaper />

        <Header
          menuView={menuView}
          setMenuView={setMenuView}
          onMenuToggle={handleMenuToggle}
          onMenuSelect={handleMenuSelect}
        />

        {menuView !== null && (
          <div
            className="animate-backdrop absolute inset-0 z-25 bg-black/40 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={() => setMenuView(null)}
          />
        )}

        <main className="relative z-10 flex flex-1 flex-col items-center overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 md:px-8">
          <CampaignCard />
        </main>

        {/* Bottom CTA button (mobile & small tablet view) */}
        <footer className="relative z-10 w-full shrink-0 px-3 pt-2 pb-[max(18px,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6 md:hidden">
          <div className="mx-auto w-full max-w-[420px]">
            {currentUser ? (
              <div className="flex h-[47px] w-full items-center justify-center rounded-[12px] bg-surface px-4 text-[14px] font-medium text-white">
                <span className="truncate">
                  Signed in as {currentUser.nickname || currentUser.email}
                </span>
              </div>
            ) : (
              <button
                type="button"
                className="flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-medium leading-[1.5] text-white transition duration-150 hover:bg-brand-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[16px]"
                onClick={handleOpenAuth}
                data-node-id="4:166"
                data-name="Sign Up/ Log In"
              >
                Sign Up/ Log In
              </button>
            )}
          </div>
        </footer>

        {toast && (
          <div
            className="animate-dropdown fixed top-4 left-1/2 z-50 max-w-[calc(100vw-32px)] -translate-x-1/2 truncate rounded-full bg-submenu px-3.5 py-2 text-[12px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.5)] md:top-auto md:bottom-7"
            role="status"
            aria-live="polite"
          >
            {toast}
          </div>
        )}
      </div>

      {isAuthOpen && (
        <AuthModal
          onClose={() => setIsAuthOpen(false)}
          onAuthSuccess={(user) => setCurrentUser(user)}
          onToast={(msg) => setToast(msg)}
        />
      )}
    </div>
  )
}

export default App
