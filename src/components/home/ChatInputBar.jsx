import { useState } from 'react'
import { CommandMenuIcon, MicIcon, SendIcon, SmileIcon } from './HomeIcons'

export function ChatInputBar({
  isMenuOpen,
  onToggleMenu,
  onSend,
  onFocus,
  onToast,
}) {
  const [text, setText] = useState('')
  const hasText = Boolean(text.trim())

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(trimmed)
    setText('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative z-20 flex shrink-0 items-center gap-2 border-t px-3 pb-[max(14px,env(safe-area-inset-bottom))] transition-[background-color,border-color,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-2.5 md:px-5 ${
        isMenuOpen
          ? 'border-transparent bg-[#1A1A1ACC] pt-3 backdrop-blur-xl md:pt-4 md:pb-3.5'
          : 'border-transparent bg-black pt-2.5 md:border-divider md:bg-sidebar/95 md:py-3'
      }`}
      data-node-id="116:97"
      data-name="Input field"
    >
      <button
        type="button"
        onClick={onToggleMenu}
        aria-label={isMenuOpen ? 'Close commands menu' : 'Open commands menu'}
        aria-expanded={isMenuOpen}
        className="relative inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-[background-color,transform] duration-200 hover:bg-brand-hover active:scale-90 sm:size-[44px]"
      >
        <CommandMenuIcon isOpen={isMenuOpen} className="h-[14px] w-[18px]" />
      </button>

      <div className="relative flex min-w-0 flex-1 items-center">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={onFocus}
          placeholder="Message"
          aria-label="Message"
          className={`h-[42px] w-full rounded-[22px] border pl-4 pr-10 text-[16px] text-white outline-none transition-all placeholder:text-[#727272] focus:border-brand/70 focus:ring-2 focus:ring-brand/20 sm:h-[44px] md:text-[14px] ${
            isMenuOpen
              ? 'border-white/[0.08] bg-[#242428]/75'
              : 'border-transparent bg-surface'
          }`}
        />
        <button
          type="button"
          onClick={() => onToast?.('Emoji picker coming soon')}
          aria-label="Insert emoji"
          className="absolute right-2 inline-flex size-[28px] cursor-pointer items-center justify-center rounded-full text-[#727272] transition-all hover:scale-110 hover:text-white active:scale-95"
        >
          <SmileIcon className="size-[19px]" />
        </button>
      </div>

      {hasText ? (
        <button
          key="send-btn"
          type="submit"
          aria-label="Send message"
          className="animate-pop inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition duration-150 hover:bg-brand-hover active:scale-90 sm:size-[44px]"
        >
          <SendIcon className="size-[19px]" />
        </button>
      ) : (
        <button
          key="mic-btn"
          type="button"
          onClick={() => onToast?.('Voice messages are disabled in preview')}
          aria-label="Voice message"
          className={`animate-pop inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border text-white transition-all hover:bg-surface-hover active:scale-90 sm:size-[44px] ${
            isMenuOpen
              ? 'border-white/[0.08] bg-[#242428]/75'
              : 'border-transparent bg-surface'
          }`}
        >
          <MicIcon className="size-[20px]" />
        </button>
      )}
    </form>
  )
}
