import { useEffect, useRef, useState } from 'react'
import { AuthModal } from './components/auth/AuthModal'
import { CampaignCard } from './components/CampaignCard'
import { DesktopSidebar } from './components/DesktopSidebar'
import { Header } from './components/Header'
import { HOME_PAGES, HomeView } from './components/home/HomeView'
import { ProfileSheet } from './components/home/ProfileSheet'
import { Wallpaper } from './components/Wallpaper'
import userProfileImg from './assets/figma/user-profile.jpg'
import { useVisualViewport } from './hooks/useVisualViewport'

function App() {
  useVisualViewport()

  const [menuView, setMenuView] = useState(null) // null | 'main' | 'socials'
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [connectedWallet, setConnectedWallet] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)
  const [profilePhoto, setProfilePhoto] = useState(userProfileImg)
  const [isGameActive, setIsGameActive] = useState(false)
  const [activePage, setActivePage] = useState('home') // highlights active shortcut in desktop sidebar
  const [hasChatInList, setHasChatInList] = useState(true)
  const [commandRequest, setCommandRequest] = useState(null)
  const [clearChatRequest, setClearChatRequest] = useState(0)
  const commandSeqRef = useRef(1)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        if (isProfileOpen) {
          setIsProfileOpen(false)
        } else if (isAuthOpen) {
          setIsAuthOpen(false)
        } else if (menuView) {
          setMenuView(null)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAuthOpen, isProfileOpen, menuView])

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

  function handleAuthSuccess(user) {
    setCurrentUser(user)
    setHasChatInList(true)
    setActivePage('home')
    setCommandRequest(null)
  }

  function handleSelectSidebarPage(pageId) {
    setActivePage(pageId)
    const meta = HOME_PAGES.find((p) => p.id === pageId)
    setCommandRequest({
      id: commandSeqRef.current++,
      command: meta?.command || null,
    })
  }

  function handleLogout() {
    setMenuView(null)
    setIsProfileOpen(false)
    setConnectedWallet(null)
    setCurrentUser(null)
    setActivePage('home')
    setCommandRequest(null)
    setToast('Logged out')
  }

  function handleClearChat() {
    setClearChatRequest((request) => request + 1)
    setHasChatInList(false)
    setToast('Chat cleared')
  }

  function handleProfilePhotoChange(photo) {
    setProfilePhoto(photo)
  }

  function handleToggleWallet(address) {
    setConnectedWallet(address)
    setToast(address ? `Wallet connected (${address})` : 'Wallet disconnected')
  }

  return (
    <div
      className="flex h-full w-full overflow-hidden bg-black text-white"
      data-node-id={currentUser ? '99:245' : '3:85'}
      data-name={currentUser ? 'Home' : 'Web app'}
    >
      <DesktopSidebar
        onOpenLogin={handleOpenAuth}
        currentUser={currentUser}
        activePage={activePage}
        onSelectPage={handleSelectSidebarPage}
        onOpenProfile={() => setIsProfileOpen(true)}
        onClearChat={handleClearChat}
        hasChatInList={hasChatInList}
        profilePhoto={profilePhoto}
      />

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-black">
        <Wallpaper />

        {!isGameActive && (
          <Header
            menuView={menuView}
            setMenuView={setMenuView}
            onMenuToggle={handleMenuToggle}
            onMenuSelect={handleMenuSelect}
            currentUser={currentUser}
            profilePhoto={profilePhoto}
            onOpenProfile={() => setIsProfileOpen(true)}
            onClearChat={handleClearChat}
            hasChatInList={hasChatInList}
          />
        )}

        {menuView !== null && (
          <div
            className="animate-backdrop absolute inset-0 z-25 bg-transparent"
            aria-hidden="true"
            onClick={() => setMenuView(null)}
          />
        )}

        {currentUser ? (
          <HomeView
            onChangePage={setActivePage}
            commandRequest={commandRequest}
            onToast={(msg) => setToast(msg)}
            user={currentUser}
            onGameActiveChange={setIsGameActive}
            onChatPresenceChange={setHasChatInList}
            clearChatRequest={clearChatRequest}
          />
        ) : (
          <>
            <main className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-6 sm:px-6 md:px-8">
              <CampaignCard />
            </main>

            {/* Bottom CTA button (mobile view only) */}
            <footer className="relative z-10 w-full shrink-0 px-3 pb-[max(20px,env(safe-area-inset-bottom))] md:hidden">
              <button
                type="button"
                className="animate-card-in flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[16px] font-medium leading-[1.5] text-white shadow-[0_10px_28px_rgba(41,167,25,0.3)] transition duration-150 hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                onClick={handleOpenAuth}
                data-node-id="4:166"
                data-name="Sign Up/ Log In"
              >
                Sign Up/ Log In
              </button>
            </footer>
          </>
        )}

        {toast && (
          <div
            className="animate-toast fixed top-[max(14px,env(safe-area-inset-top))] left-1/2 z-50 max-w-[calc(100vw-24px)] -translate-x-1/2 rounded-full border border-white/10 bg-submenu/95 px-4 py-2 text-center text-[12px] font-medium text-white shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md md:top-auto md:bottom-[28px] md:whitespace-nowrap"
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
          onAuthSuccess={handleAuthSuccess}
          onToast={(msg) => setToast(msg)}
        />
      )}

      {isProfileOpen && currentUser && (
        <ProfileSheet
          user={currentUser}
          profilePhoto={profilePhoto}
          onProfilePhotoChange={handleProfilePhotoChange}
          connectedWallet={connectedWallet}
          onToggleWallet={handleToggleWallet}
          onLogout={handleLogout}
          onToast={(msg) => setToast(msg)}
          onClose={() => setIsProfileOpen(false)}
        />
      )}
    </div>
  )
}

export default App
